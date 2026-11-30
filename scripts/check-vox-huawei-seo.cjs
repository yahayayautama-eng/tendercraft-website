const assert = require('node:assert/strict');
const { writeFileSync } = require('node:fs');
const { chromium } = require('playwright');

const base = (process.env.CHECK_BASE || 'http://localhost:3011').replace(/\/$/, '');
const path = '/apps/vox-reader/huawei';
const paths = [path, ...['read-epub-aloud-offline', 'read-pdf-aloud', 'huawei-id-pro-restore'].map(s => `${path}/${s}`)];
(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const results = [];
  try {
    for (const width of [390, 1440]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      await page.route(/clarity\.ms/, route => route.abort());
      for (const route of paths) {
        const response = await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded' });
        assert.equal(response.status(), 200);
        assert.equal(await page.locator('h1').count(), 1);
        const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
        assert.equal(canonical, `https://tendercrafthq.com${route}`);
        const robots = page.locator('meta[name="robots"]');
        assert.ok(!(await robots.count() ? await robots.first().getAttribute('content') : '').includes('noindex'));
        assert.equal(await page.locator(`a[href="https://appgallery.huawei.com/app/C119694355"]`).count() > 0, true);
        assert.ok(await page.locator('meta[property="og:image"]').getAttribute('content'));
        const graphs = await page.locator('script[type="application/ld+json"]').allTextContents();
        for (const graph of graphs) JSON.parse(graph);
        assert.ok(!graphs.some(g => g.includes('aggregateRating')));
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
        assert.equal(overflow, false, `Horizontal overflow at ${width}: ${route}`);
        if (route === path) {
          await page.getByText('How much listening is free?', { exact: true }).click();
          assert.ok(await page.locator('details[open]').innerText().then(t => t.includes('one hour')));
        }
        results.push({ path: route, width, status: response.status(), canonical, schema: 'valid JSON; no fabricated ratings', overflow });
      }
      await page.close();
    }
    const page = await browser.newPage();
    assert.equal((await page.goto(`${base}${path}/does-not-exist`)).status(), 404);
    for (const asset of ['/vox-reader/huawei/reader.png', '/vox-reader/huawei/icon.png', '/vox-reader/huawei/the-lighthouse.txt', '/vox-reader/huawei/the-lighthouse.epub', `${path}/opengraph-image`]) {
      const status = await page.evaluate(async url => (await fetch(url)).status, `${base}${asset}`);
      assert.equal(status, 200, asset);
    }
    const sitemap = await page.evaluate(async url => (await fetch(url)).text(), `${base}/sitemap.xml`);
    for (const route of paths) assert.ok(sitemap.includes(`https://tendercrafthq.com${route}`));
    await page.goto(`${base}${path}`);
    await page.evaluate(() => { window.__events = []; window.clarity = (...args) => window.__events.push(args); });
    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('link', { name: 'Get Vox Reader on AppGallery', exact: true }).first().click();
    const popup = await popupPromise;
    await popup.close();
    assert.deepEqual(await page.evaluate(() => window.__events), [['event', 'vox_huawei_appgallery_click']]);
    await page.close();
    const report = { checkedAt: new Date().toISOString(), base, results, assets: 'passed', unknownGuide: 404, sitemap: 'all four URLs', outboundEvent: 'callback verified; not proof of analytics ingestion or purchases' };
    if (process.env.CHECK_REPORT) writeFileSync(process.env.CHECK_REPORT, JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
