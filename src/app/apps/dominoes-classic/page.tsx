import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { dominoesClassic } from '@/lib/dominoes-classic';
import { getSiteUrl } from '@/lib/site';

const baseUrl = getSiteUrl();
const pageUrl = `${baseUrl}${dominoesClassic.path}`;
const description = 'Play classic dominoes offline on Huawei phones: Draw, Block and All Fives against Easy, Medium or Hard bots. No ads, no in-app purchases, no internet needed.';

export const metadata: Metadata = {
  title: 'Dominoes Classic: Offline Dominoes for Huawei Phones',
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Dominoes Classic: Offline Dominoes for Huawei | Tendercraft',
    description,
    url: pageUrl,
    type: 'website',
    images: [{ url: '/apps/dominoes-classic/table.png', width: 2400, height: 1080, alt: 'Dominoes Classic match on the Modern Dark table' }],
  },
  twitter: { card: 'summary_large_image', title: 'Dominoes Classic: Offline Dominoes for Huawei', description, images: ['/apps/dominoes-classic/table.png'] },
};

const screens = [
  { src: 'table.png', alt: 'A Draw match on the Modern Dark table with the player hand at the bottom', caption: 'Draw mode against one bot on the Modern Dark table.' },
  { src: 'african-table.png', alt: 'A match on the African Pattern table', caption: 'All four tables are included: Wooden, Chinese, Modern Dark and African Pattern.' },
  { src: 'options.png', alt: 'Options screen with tables, large tiles, large text, high contrast and language', caption: 'Large tiles, large text and high contrast are one tap away.' },
];

const faq = [
  { question: 'Can I play dominoes without internet?', answer: 'Yes. Dominoes Classic runs fully offline. Matches, coins, wins and settings are stored on your phone.' },
  { question: 'Which dominoes games are included?', answer: 'Three classic modes: Draw (take from the boneyard when you cannot play), Block (pass when you cannot play) and All Fives (score when the open ends add up to a multiple of five).' },
  { question: 'How hard are the bots?', answer: 'Choose Easy, Medium or Hard. Bots play by the same rules as you and never see your tiles. You can play against 1, 2 or 3 bots.' },
  { question: 'Are there ads or in-app purchases?', answer: `No. Dominoes Classic is a one-time paid download (about US$${dominoesClassic.priceUsd}; the price shown in AppGallery is converted for your region). All four tables are included. There are no ads, subscriptions or in-app purchases.` },
  { question: 'Where can I download it?', answer: 'Dominoes Classic is published on Huawei AppGallery for Huawei phones. Search for "Dominoes Classic" by Tendercraft in AppGallery or use the link on this page.' },
  { question: 'Is it easy to read?', answer: 'Yes. Turn on Large tiles, Large text or High contrast in Options. You can play by dragging tiles or by tapping a tile and then choosing an end.' },
  { question: 'Does it save my match?', answer: 'Yes. Close the app at any time and resume the match where you left off.' },
];

export default function DominoesClassicPage() {
  const webPage = {
    '@type': 'WebPage',
    name: 'Dominoes Classic: Offline Dominoes for Huawei Phones',
    url: pageUrl,
    description,
    dateModified: dominoesClassic.updatedAt,
    mainEntity: {
      '@type': 'MobileApplication', '@id': `${pageUrl}#app`, name: dominoesClassic.name,
      url: pageUrl, applicationCategory: 'GameApplication', applicationSubCategory: 'Board game',
      operatingSystem: 'Android (Huawei EMUI)', inLanguage: 'en',
      image: `${baseUrl}/apps/dominoes-classic/icon-512.png`,
      screenshot: screens.map((s) => `${baseUrl}/apps/dominoes-classic/${s.src}`),
      publisher: { '@type': 'Organization', name: 'Tendercraft', url: baseUrl },
      featureList: ['Draw, Block and All Fives modes', 'Easy, Medium and Hard bots', '1 to 3 opponents', 'Four tables included', 'Large tiles, large text and high contrast', 'Fully offline', 'No ads or in-app purchases'],
      installUrl: dominoesClassic.appGalleryUrl,
      sameAs: dominoesClassic.appGalleryUrl,
      offers: { '@type': 'Offer', price: dominoesClassic.priceUsd, priceCurrency: 'USD', url: dominoesClassic.appGalleryUrl },
    },
    publisher: { '@type': 'Organization', name: 'Tendercraft', url: baseUrl },
  };
  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      webPage,
      { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Apps', item: `${baseUrl}/apps` },
          { '@type': 'ListItem', position: 3, name: dominoesClassic.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <article className="pb-20 text-[#2a2118] dark:text-[#f8f2e9]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema).replace(/</g, '\\u003c') }} />
      <div className="bg-[#efe6d8] dark:bg-[#171c27] border-b border-[#d8c9b7] dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-14 sm:py-20 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
          <div>
            <p className="text-sm font-bold tracking-widest uppercase text-[#854600] dark:text-amber-300">An offline board game by Tendercraft</p>
            <h1 className="mt-4 text-4xl sm:text-6xl font-extrabold leading-tight tracking-tight">Dominoes Classic</h1>
            <p className="mt-3 text-2xl font-semibold">The dominoes you know, anytime.</p>
            <p className="mt-5 text-lg sm:text-xl leading-relaxed max-w-xl">Play Draw, Block and All Fives against fair bots on your Huawei phone, with no internet needed.</p>
            <p className="mt-4 text-base leading-relaxed max-w-xl">One paid download. All four tables included. No ads and no in-app purchases.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={dominoesClassic.appGalleryUrl} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#824100] px-6 py-3 font-bold text-white hover:bg-[#633100] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#824100]">Get it on Huawei AppGallery</a>
              <span className="font-semibold">Published on Huawei AppGallery · for Huawei phones</span>
            </div>
          </div>
          <a href="/apps/dominoes-classic/table.png" className="block overflow-hidden rounded-2xl border-2 border-[#a5927e] shadow-xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#824100]" aria-label="Open full-size gameplay screenshot">
            <Image src="/apps/dominoes-classic/table.png" width={2400} height={1080} alt="Actual game screen showing a Draw match, the boneyard count and the player hand" priority sizes="(max-width: 1024px) 100vw, 55vw" className="w-full h-auto" />
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <section className="py-16 sm:py-20" aria-labelledby="modes-heading">
          <p className="font-bold uppercase tracking-widest text-sm text-[#854600] dark:text-amber-300">Three classic modes</p>
          <h2 id="modes-heading" className="mt-3 text-3xl sm:text-4xl font-bold">Pick the dominoes game you grew up with</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {[
              ['Draw', 'Can’t play? Take tiles from the boneyard until you can. First to 100 points wins.'],
              ['Block', 'No boneyard. If you can’t play, you pass. Empty your hand first or hold the lowest pips.'],
              ['All Fives', 'Score whenever the open ends add up to a multiple of five. A favourite in bars and family games.'],
            ].map(([title, copy]) => <div key={title} className="rounded-2xl border border-[#d8c9b7] dark:border-white/15 bg-[#faf7f1] dark:bg-[#171c27] p-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-relaxed">{copy}</p></div>)}
          </div>
        </section>

        <section className="pb-16" aria-labelledby="preview-heading">
          <h2 id="preview-heading" className="text-3xl sm:text-4xl font-bold">See the actual game</h2>
          <p className="mt-3 max-w-2xl leading-relaxed">These screenshots were captured from the release build. Open any image to see it at full size.</p>
          <div className="mt-8 grid md:grid-cols-2 gap-7">
            {screens.map((screen) => <figure key={screen.src} className="rounded-2xl overflow-hidden border border-[#d8c9b7] dark:border-white/15 bg-[#faf7f1] dark:bg-[#171c27]"><a href={`/apps/dominoes-classic/${screen.src}`} className="block focus-visible:outline-3 focus-visible:outline-[#824100]" aria-label={`Open full-size image: ${screen.alt}`}><Image src={`/apps/dominoes-classic/${screen.src}`} width={2400} height={1080} alt={screen.alt} sizes="(max-width: 768px) 100vw, 50vw" className="w-full h-auto" /></a><figcaption className="p-4 font-medium">{screen.caption}</figcaption></figure>)}
          </div>
        </section>

        <section className="pb-16" aria-labelledby="facts-heading"><h2 id="facts-heading" className="text-3xl font-bold">Game facts at a glance</h2><dl className="mt-6 grid sm:grid-cols-2 gap-5">{[
          ['Developer', 'Tendercraft'], ['Platform', 'Huawei phones (Huawei AppGallery)'],
          ['Modes', 'Draw, Block, All Fives'], ['Opponents', '1 to 3 bots: Easy, Medium or Hard'],
          ['Tables', 'Wooden, Chinese, Modern Dark, African Pattern'], ['Accessibility', 'Large tiles, large text, high contrast; drag or tap to play'],
          ['Purchase model', `One-time paid download (about US$${dominoesClassic.priceUsd}); no ads or in-app purchases`], ['Internet while playing', 'Not required'],
        ].map(([term, value]) => <div key={term} className="border-b border-[#d8c9b7] dark:border-white/15 pb-4"><dt className="font-bold">{term}</dt><dd className="mt-1">{value}</dd></div>)}</dl><p className="mt-4 text-sm">Product information updated by Tendercraft on November 30, 2026. Price is converted by AppGallery for your region.</p></section>

        <section className="pb-16" aria-labelledby="faq-heading"><h2 id="faq-heading" className="text-3xl sm:text-4xl font-bold">Good to know</h2><div className="mt-6 divide-y divide-[#d8c9b7] dark:divide-white/15">{faq.map((item) => <div key={item.question} className="py-5"><h3 className="text-lg font-bold">{item.question}</h3><p className="mt-2 max-w-3xl leading-relaxed">{item.answer}</p></div>)}</div></section>

        <section className="rounded-3xl bg-[#efe6d8] dark:bg-[#171c27] p-8 sm:p-10" aria-labelledby="more-heading"><h2 id="more-heading" className="text-2xl sm:text-3xl font-bold">Get the game and get in touch</h2><div className="mt-5 flex flex-wrap gap-x-7 gap-y-3 font-semibold"><a href={dominoesClassic.appGalleryUrl} className="underline underline-offset-4">Dominoes Classic on Huawei AppGallery</a><Link href="/privacy" className="underline underline-offset-4">Privacy policy</Link><a href="mailto:hello@tendercrafthq.com?subject=Dominoes%20Classic%20question" className="underline underline-offset-4">Email support</a></div><p className="mt-5">Built and supported by Tendercraft.</p></section>

        <section className="mt-10 rounded-3xl border border-[#d8c9b7] dark:border-white/10 p-8 sm:p-10 space-y-3">
          <h2 className="text-xl font-bold">More games and apps from Tendercraft</h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-sm pt-1">
            <Link href="/apps/large-print-crosswords" className="hover:underline">Large Print Crosswords</Link>
            <Link href="/apps/vox-reader" className="hover:underline">Vox Reader (Offline TTS)</Link>
            <Link href="/apps" className="text-blue-600 dark:text-blue-400 hover:underline">All apps →</Link>
          </div>
        </section>
      </div>
    </article>
  );
}
