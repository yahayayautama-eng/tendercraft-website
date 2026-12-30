import type { Metadata } from 'next';
import Link from 'next/link';
import { getSiteUrl } from '@/lib/site';
import { largePrintCrosswords } from '@/lib/large-print-crosswords';

const baseUrl = getSiteUrl();
const url = `${baseUrl}${largePrintCrosswords.path}/crossword-app-for-seniors`;
const title = 'Crossword App for Seniors on a Fire Tablet';
const description =
  'A large-print crossword app for older adults on Amazon Fire tablets: big text, no ads, no timer and offline play. Free to download, with a one-time unlock.';

export const metadata: Metadata = { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: 'article' } };

const faq = [
  {
    question: 'How much does Large Print Crosswords cost?',
    answer: 'It is free to download, with a one-time unlock that opens the full puzzle library. There are no ads and no subscription. The price of the unlock depends on your Amazon marketplace, and you see it before you buy.',
  },
  {
    question: 'Is it good for someone with low vision?',
    answer: 'It offers three text sizes (Large, Larger and Largest) and two high-contrast colour themes. It is not a substitute for advice from an eye-care professional, and VoiceView compatibility has not been independently verified.',
  },
  {
    question: 'Does it work on a Kindle Paperwhite?',
    answer: 'No. It is an app for compatible Amazon Fire tablets. Kindle e-readers such as Paperwhite are a different device family and do not run Appstore apps.',
  },
  {
    question: 'Does it need Wi-Fi?',
    answer: 'No. Once the app is installed, puzzles and progress stay on the tablet and play works without a connection.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Article', headline: title, description, url, datePublished: '2026-11-12', dateModified: largePrintCrosswords.updatedAt, author: { '@type': 'Organization', name: 'Tendercraft', url: baseUrl }, publisher: { '@type': 'Organization', name: 'Tendercraft', url: baseUrl } },
    { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: largePrintCrosswords.name, item: `${baseUrl}${largePrintCrosswords.path}` },
        { '@type': 'ListItem', position: 3, name: 'Crossword app for seniors', item: url },
      ],
    },
  ],
};

export default function FreeCrosswordAppForSeniorsPage() {
  const dir = largePrintCrosswords.path;
  return <article className="max-w-4xl mx-auto px-4 sm:px-8 py-14 sm:py-20 text-zinc-900 dark:text-zinc-100">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <Link href={dir} className="font-semibold text-blue-700 dark:text-blue-300 underline underline-offset-4">← Large Print Crosswords</Link>
    <h1 className="mt-7 text-4xl sm:text-5xl font-extrabold tracking-tight">A crossword app for seniors on a Fire tablet</h1>
    <p className="mt-5 text-lg leading-relaxed">Many crossword apps are hard to read, full of ads or built around a countdown. Large Print Crosswords is made the other way round: big letters, calm colours, no timer and no ads. It runs on compatible Amazon Fire tablets.</p>
    <div className="mt-10 space-y-10 text-lg leading-relaxed">
      <section><h2 className="text-2xl font-bold">Easy to read</h2><p className="mt-3">Choose Large, Larger or Largest text in Settings. The current clue is shown in large print above its answer boxes, and the on-screen keyboard has big keys. Switch between Warm Parchment and Deep Charcoal if one is easier on your eyes.</p></section>
      <section><h2 className="text-2xl font-bold">No pressure</h2><p className="mt-3">There is no timer, no score and no penalty for help. Check an answer when you want to, or reveal a letter or a whole word if you are stuck. Progress saves automatically, so you can stop and come back later.</p></section>
      <section><h2 className="text-2xl font-bold">What you get</h2><ul className="mt-3 list-disc pl-6 space-y-2"><li>120 library puzzles at three levels: Easy, Medium and Hard.</li><li>30 daily puzzles in a rotation that repeats after 30 days.</li><li>Every display setting and every help button.</li></ul><p className="mt-3">It is free to download, and a one-time unlock opens the full library. The unlock is tied to your Amazon account, so you can restore it on your other Fire tablets without paying again. There is no subscription.</p></section>
      <section><h2 className="text-2xl font-bold">A good gift for a parent or grandparent</h2><p className="mt-3">Set it up on their tablet, pick a comfortable text size together, and show them the Check button. There is no account to create and nothing to sign in to. Read <Link href={`${dir}/choosing-a-readable-crossword-app`} className="underline underline-offset-4">choosing a readable crossword app</Link> for more on what to look for.</p></section>
      <section><h2 className="text-2xl font-bold">Common questions</h2><div className="mt-3 divide-y divide-zinc-200 dark:divide-zinc-700">{faq.map((f) => <div key={f.question} className="py-4"><h3 className="font-bold">{f.question}</h3><p className="mt-2">{f.answer}</p></div>)}</div></section>
    </div>
    <p className="mt-12 rounded-2xl bg-amber-50 text-amber-950 dark:bg-amber-950/40 dark:text-amber-100 p-6">{largePrintCrosswords.amazonUrl ? <a href={largePrintCrosswords.amazonUrl} className="font-bold underline underline-offset-4">Get Large Print Crosswords on the Amazon Appstore</a> : <Link href={dir} className="font-bold underline underline-offset-4">See Large Print Crosswords</Link>}.</p>
  </article>;
}
