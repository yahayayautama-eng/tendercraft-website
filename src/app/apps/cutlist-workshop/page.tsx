import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { cutlistWorkshop, cutlistContactUrl } from '@/lib/cutlist-workshop';
import { getSiteUrl } from '@/lib/site';

const baseUrl = getSiteUrl();
const pageUrl = `${baseUrl}${cutlistWorkshop.path}`;
const assets = cutlistWorkshop.path;
const title = 'CutList Workshop – Plywood & Lumber Cut List Optimizer for Android';
const description =
  'Plan plywood sheets and lumber, pipe or profile cuts on your phone or tablet. Saw kerf, grain direction, edge banding, feet/inches or mm. No accounts, no ads, no subscription.';
const definition =
  'CutList Workshop is a cut list optimizer for Android phones and tablets. It lays out parts on plywood, MDF and other sheets, and along lumber, pipe and metal profiles, and accounts for saw kerf, edge trim, grain direction and edge banding. Planning works offline, and projects stay on the device.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'CutList Workshop: cut list optimizer for Android',
    description,
    url: pageUrl,
    type: 'website',
    images: [{ url: `${assets}/og.jpg`, width: 1200, height: 630, alt: 'CutList Workshop showing a plywood cut plan for a kitchen base cabinet' }],
  },
  twitter: { card: 'summary_large_image', title: 'CutList Workshop', description, images: [`${assets}/og.jpg`] },
};

const screens = [
  { file: 'cut-plan', alt: 'Cut plan for a kitchen base cabinet on a 48 by 96 inch sheet, with part names, cut sizes and the waste area hatched', caption: 'Every part placed on the sheet, with kerf and edge trim included.' },
  { file: 'cabinet-wizard', alt: '3D Cabinet Wizard with an exploded view of a base cabinet and fields for width, height, depth and thickness', caption: 'Enter a cabinet size and get its parts. Turn it or pull it apart in 3D.' },
  { file: 'scan', alt: 'Review Scanned Parts window listing six parts with sizes and quantities read from a photo', caption: 'Photograph a written cut list, then check the parts before importing.' },
  { file: 'workshop-mode', alt: 'Workshop Mode showing one cut at a time with the fence setting in large type and a Mark Done button', caption: 'Workshop Mode shows one cut at a time with the fence setting in large type.' },
  { file: 'keypad', alt: 'Add Part screen with a large keypad and one-tap fraction keys', caption: 'A large keypad with one-tap fractions.' },
  { file: 'linear', alt: 'Linear cut plan showing lengths laid out along stock bars', caption: 'The same planning for lumber, pipe and profiles.' },
];

const faq = [
  { question: 'What is CutList Workshop?', answer: definition },
  { question: 'Where can I download CutList Workshop?', answer: 'CutList Workshop is free to download on Google Play for Android phones and tablets. Search for CutList Workshop, or use the Google Play button on this page.' },
  { question: 'How do I make a cut list for plywood?', answer: 'List every part with its finished width, length and quantity, mark which edges get edge banding and whether the grain direction matters, then enter your sheet size (for example 4 x 8 feet or 2440 x 1220 mm) and your saw blade kerf. CutList Workshop lays the parts out on as few sheets as it can and shows the cutting diagram, the waste and the number of sheets to buy.' },
  { question: 'What is saw kerf, and why does it matter?', answer: 'Kerf is the width of material the saw blade removes in each cut, often about 3 mm (1/8 inch). If a plan ignores it, parts come out short or the last part does not fit on the sheet. CutList Workshop leaves a kerf gap between parts, so the plan matches what your saw really cuts.' },
  { question: 'How does it handle edge banding?', answer: 'Mark the edges that get banding and set the band thickness. The app subtracts that thickness from the cut size, so the part reaches its finished size once the banding is on.' },
  { question: 'Can it plan cuts for lumber, pipe or aluminium profiles?', answer: 'Yes. Linear (1D) mode plans lengths along bars of lumber, steel tube, pipe and aluminium or uPVC window profiles, with kerf, and shows how many bars to buy.' },
  { question: 'Does it work without internet?', answer: 'Yes. Planning, photo scanning, Workshop Mode and PDF export run on the device. Buying or restoring Workshop Pro needs a connection to Google Play.' },
  { question: 'Does it use feet and inches or millimetres?', answer: 'Both. You can work in fractional inches, feet and inches, decimal inches, mm or cm. Fractions go down to 1/32 inch.' },
  { question: 'Can I cut the plan on a table saw?', answer: 'Yes. Table saw modes limit the layout to rip-then-crosscut stages, so each cut runs edge to edge. There is also a panel saw mode.' },
  { question: 'What is free, and what does Pro add?', answer: `Free includes unlimited parts, the totals for every sheet, the full plan and Workshop Mode for the first sheet or bar, and a watermarked PDF. Workshop Pro is a one-time purchase, planned at US$${cutlistWorkshop.unlockPriceUsd} with regional prices, that opens every sheet and bar, unlimited projects, automatic offcut reuse and clean PDFs. There is no subscription.` },
  { question: 'How accurate is the photo scan?', answer: 'Clear printed or neatly written lists work best. The app shows what it read and lists any lines it skipped, and you check and edit the parts before importing.' },
  { question: 'Which devices does it run on?', answer: 'Android phones and tablets with Android 8.0 or later. It is not available for iPhone or iPad.' },
];

const linkStyle = 'underline underline-offset-4';

export default function CutlistWorkshopPage() {
  const playUrl = cutlistWorkshop.availability === 'available' ? cutlistWorkshop.playUrl : null;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: cutlistWorkshop.name,
        description: definition,
        url: pageUrl,
        operatingSystem: 'Android 8.0 or later',
        applicationCategory: 'UtilitiesApplication',
        applicationSubCategory: 'Cut list optimizer',
        image: `${baseUrl}${assets}/icon-512.png`,
        screenshot: screens.map((s) => `${baseUrl}${assets}/${s.file}.webp`),
        publisher: { '@type': 'Organization', name: 'Tendercraft', url: baseUrl },
        ...(playUrl
          ? {
              isAccessibleForFree: true,
              downloadUrl: playUrl,
              installUrl: playUrl,
              offers: [
                { '@type': 'Offer', name: 'Free download', price: '0', priceCurrency: 'USD' },
                { '@type': 'Offer', name: 'Workshop Pro, one-time in-app purchase', price: cutlistWorkshop.unlockPriceUsd, priceCurrency: 'USD', url: playUrl },
              ],
            }
          : {}),
      },
      { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Apps', item: `${baseUrl}/apps` },
          { '@type': 'ListItem', position: 3, name: cutlistWorkshop.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <article className="pb-20 text-[#1c1917] dark:text-[#f3f1ec]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <div className="bg-[#f3f1ec] dark:bg-[#1c1917] border-b border-[#d6d1c4] dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div>
            <Image src={`${assets}/icon-512.png`} width={72} height={72} alt="" className="rounded-2xl" />
            <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">CutList Workshop: plan every cut before you touch the saw</h1>
            <p className="mt-5 text-lg leading-relaxed max-w-xl">{definition}</p>
            <p className="mt-4 text-base leading-relaxed max-w-xl">Free to start. One-time Pro unlock, no subscription. No accounts, no ads.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {playUrl ? (
                <a href={playUrl} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#c2410c] px-6 py-3 font-bold text-white hover:bg-[#9a3412] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#c2410c]">Get it on Google Play</a>
              ) : (
                <>
                  <span className="inline-flex min-h-12 items-center rounded-xl border-2 border-[#c2410c] px-6 py-3 font-bold text-[#9a3412] dark:border-orange-300 dark:text-orange-200">Coming soon to Google Play</span>
                  <a href={cutlistContactUrl('Tell me when CutList Workshop is out')} className={`font-semibold ${linkStyle}`}>Email us to hear when it is out</a>
                </>
              )}
            </div>
          </div>
          <Image src={`${assets}/cut-plan.webp`} width={1080} height={2400} alt={screens[0].alt} priority sizes="(max-width: 1024px) 70vw, 320px" className="mx-auto w-full max-w-[20rem] h-auto rounded-[2rem] border-2 border-[#d6d1c4] dark:border-white/20 shadow-xl" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <section className="py-16" aria-labelledby="video-heading">
          <h2 id="video-heading" className="text-3xl sm:text-4xl font-bold">See it work</h2>
          {cutlistWorkshop.youtubeId ? (
            <iframe className="mt-6 aspect-video w-full rounded-2xl" src={`https://www.youtube-nocookie.com/embed/${cutlistWorkshop.youtubeId}`} title="CutList Workshop video" allowFullScreen loading="lazy" />
          ) : (
            <video className="mt-6 aspect-video w-full rounded-2xl border border-[#d6d1c4] dark:border-white/15" controls playsInline preload="none" poster={`${assets}/video-poster.jpg`} src={`${assets}/promo.mp4`} aria-label="Video of CutList Workshop: designing a cabinet, planning the sheet and following the cuts" />
          )}
        </section>

        <section className="pb-16" aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-3xl sm:text-4xl font-bold">What it does</h2>
          <dl className="mt-8 grid md:grid-cols-2 gap-x-12 gap-y-8">
            {[
              ['Sheets and lengths in one app', 'Plan plywood, MDF, melamine or sheet metal, and lumber, pipe, tube or aluminium profiles.'],
              ['Real saw settings', 'Set blade kerf and edge trim, lock the grain, and choose a table saw or panel saw cutting mode.'],
              ['Edge banding worked out', 'Mark the banded edges and the app subtracts the band thickness from the cut size.'],
              ['Cabinet parts from a size', 'Base cabinets, wall cabinets, bookshelves and drawer boxes, with a 3D view you can turn and pull apart.'],
              ['Parts from a photo or a file', 'Scan a written list on the device, or paste and import CSV from a spreadsheet.'],
              ['Shopping list and PDFs', 'See sheets to buy, banding length and estimated cost. Export cut plans and part labels in US Letter or A4.'],
            ].map(([t, c]) => (
              <div key={t}><dt className="text-xl font-bold">{t}</dt><dd className="mt-2 leading-relaxed">{c}</dd></div>
            ))}
          </dl>
        </section>

        <section className="pb-16" aria-labelledby="screens-heading">
          <h2 id="screens-heading" className="text-3xl sm:text-4xl font-bold">Screens from the app</h2>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-6">
            {screens.map((s) => (
              <figure key={s.file}>
                <a href={`${assets}/${s.file}.webp`} aria-label={`Open full-size image: ${s.alt}`} className="block overflow-hidden rounded-2xl border border-[#d6d1c4] dark:border-white/15 focus-visible:outline-3 focus-visible:outline-[#c2410c]">
                  <Image src={`${assets}/${s.file}.webp`} width={1080} height={2400} alt={s.alt} sizes="(max-width: 768px) 50vw, 33vw" className="w-full h-auto" />
                </a>
                <figcaption className="mt-3 leading-relaxed">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          <figure className="mt-10">
            <Image src={`${assets}/tablet.webp`} width={2560} height={1600} alt="Cut plan on a tablet, with the sheet layout and project details side by side" sizes="(max-width: 1152px) 100vw, 1088px" className="w-full h-auto rounded-2xl border border-[#d6d1c4] dark:border-white/15" />
            <figcaption className="mt-3 leading-relaxed">On a tablet the plan and its details sit side by side.</figcaption>
          </figure>
        </section>

        <section className="pb-16" aria-labelledby="privacy-heading">
          <h2 id="privacy-heading" className="text-3xl sm:text-4xl font-bold">Privacy</h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">Projects, cut plans and photos stay on your device, and we never receive them. Google Play Billing and Google ML Kit, the text reader behind the photo scan, may send technical diagnostics to Google. Read the full <Link href={cutlistWorkshop.privacyUrl} className={`font-semibold ${linkStyle}`}>privacy policy</Link>.</p>
        </section>

        <section className="pb-16" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-3xl sm:text-4xl font-bold">Questions and answers</h2>
          <div className="mt-6 divide-y divide-[#d6d1c4] dark:divide-white/15">
            {faq.map((item) => <div key={item.question} className="py-5"><h3 className="text-lg font-bold">{item.question}</h3><p className="mt-2 max-w-3xl leading-relaxed">{item.answer}</p></div>)}
          </div>
        </section>

        <p>Built and supported by Tendercraft. <a href={cutlistContactUrl()} className={`font-semibold ${linkStyle}`}>Email product support</a></p>
      </div>
    </article>
  );
}
