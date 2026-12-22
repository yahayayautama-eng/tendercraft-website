import type { Metadata } from 'next';
import Link from 'next/link';
import { quietScribe, quietScribeContactUrl } from '@/lib/quietscribe';
import { getSiteUrl } from '@/lib/site';

const baseUrl = getSiteUrl();
const pageUrl = `${baseUrl}${quietScribe.path}`;
const title = 'QuietScribe – Offline Audio to Text Transcription for Android';
const description =
  'Transcribe recordings, lectures, meetings and WhatsApp voice notes into text on your Android phone, offline. Audio is never uploaded. Free for files up to 15 minutes, one-time Pro, no subscription.';
const definition =
  'QuietScribe is an offline transcription app for Android that turns audio into text on the phone. It records or imports audio and video, including WhatsApp voice notes, and transcribes them without uploading the recording. After a one-time language download, speech to text works without internet.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: { title: 'QuietScribe: offline transcription for Android', description, url: pageUrl, type: 'website' },
  twitter: { card: 'summary', title: 'QuietScribe', description },
};

const faq = [
  { question: 'What is QuietScribe?', answer: definition },
  { question: 'Where can I download QuietScribe?', answer: 'QuietScribe is free to download on Google Play for Android phones and tablets with Android 10 or later. Search for QuietScribe, or use the Google Play button on this page.' },
  { question: 'Can I transcribe audio without internet on Android?', answer: `Yes. Download the free Global language model once (about ${quietScribe.modelSizeMb} MB). After that, QuietScribe transcribes on the phone with no internet connection, even in airplane mode.` },
  { question: 'How do I turn a WhatsApp voice note into text?', answer: 'In WhatsApp, press and hold the voice note, tap the share button, and choose QuietScribe. The app transcribes it on your phone and shows the text, which you can copy or save as a .txt file.' },
  { question: 'Is my audio uploaded anywhere?', answer: 'No. Speech recognition runs on the phone, and your audio and transcripts stay in the app until you export or delete them. The internet is used only to download language models and for Google Play purchases.' },
  { question: 'How long a file can I transcribe for free?', answer: `Up to ${quietScribe.freeMinutesPerFile} minutes per recording or file. QuietScribe Pro, a one-time purchase with no subscription, removes that limit.` },
  { question: 'Which languages does it support?', answer: `The free Global pack detects the spoken language by itself and covers ${quietScribe.languageCount} languages. Accuracy depends on the language, the accent and the recording. Clear speech close to the microphone works best.` },
  { question: 'Can it make subtitles?', answer: 'Yes, with Pro. QuietScribe makes SRT and WebVTT subtitle files from video or audio, and exports transcripts as PDF with timestamps.' },
  { question: 'Which file types can I open?', answer: 'MP3, M4A, WAV, OGG and Opus audio, and MP4 video. Long files keep transcribing in the background with a progress notification.' },
];

const linkStyle = 'underline underline-offset-4';

export default function QuietScribePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: quietScribe.name,
        alternateName: 'QuietScribe Offline Transcribe',
        description: definition,
        url: pageUrl,
        operatingSystem: 'Android 10 or later',
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Offline transcription, speech to text',
        publisher: { '@type': 'Organization', name: 'Tendercraft', url: baseUrl },
        isAccessibleForFree: true,
        downloadUrl: quietScribe.playUrl,
        installUrl: quietScribe.playUrl,
        offers: { '@type': 'Offer', name: 'Free download', price: '0', priceCurrency: 'USD', url: quietScribe.playUrl },
        featureList: [
          'Offline speech to text after a one-time model download',
          'Transcribe WhatsApp voice notes shared to the app',
          'Voice recorder with bookmarks, widget and Quick Settings tile',
          'Opens MP3, M4A, WAV, OGG, Opus and MP4',
          'Automatic language detection across 99 languages',
          'Pro: SRT and WebVTT subtitles, meeting minutes, PDF with timestamps, batch import, transcript search',
        ],
      },
      { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Apps', item: `${baseUrl}/apps` },
          { '@type': 'ListItem', position: 3, name: quietScribe.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <article className="pb-20 text-[#1c1917] dark:text-[#f3f1ec]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <div className="bg-[#f3f1ec] dark:bg-[#1c1917] border-b border-[#d6d1c4] dark:border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">QuietScribe: audio to text, offline, on your phone</h1>
          <p className="mt-5 text-lg leading-relaxed max-w-2xl">{definition}</p>
          <p className="mt-4 text-base leading-relaxed max-w-2xl">Free for files up to {quietScribe.freeMinutesPerFile} minutes. One-time Pro, no subscription. No account needed.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={quietScribe.playUrl} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#1d4ed8] px-6 py-3 font-bold text-white hover:bg-[#1e3a8a] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#1d4ed8]">Get it on Google Play</a>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <section className="py-16" aria-labelledby="features-heading">
          <h2 id="features-heading" className="text-3xl sm:text-4xl font-bold">What it does</h2>
          <dl className="mt-8 grid md:grid-cols-2 gap-x-12 gap-y-8">
            {[
              ['Works without internet', `Download a free language model once (about ${quietScribe.modelSizeMb} MB). After that, transcription works offline, even in airplane mode.`],
              ['Record', 'A voice recorder with a live waveform, pause and resume, and bookmarks. Start it from a home screen widget or a Quick Settings tile.'],
              ['WhatsApp voice notes and files', 'Share voice notes from WhatsApp and other apps, or open MP3, M4A, WAV, OGG, Opus and MP4 files. Long files keep going in the background.'],
              ['Read, edit and share', 'Tap any line to hear that moment, fix words in the app, then copy the text or save a .txt file.'],
              [`${quietScribe.languageCount} languages`, 'The free Global pack detects the spoken language by itself. Accuracy depends on the language, the accent and the recording.'],
              ['Pro, one payment', 'Files longer than 15 minutes, meeting minutes, SRT and WebVTT subtitles, PDF with timestamps, batch import, transcript search and a larger model for phones with 6 GB of memory or more.'],
            ].map(([t, c]) => (
              <div key={t}><dt className="text-xl font-bold">{t}</dt><dd className="mt-2 leading-relaxed">{c}</dd></div>
            ))}
          </dl>
        </section>

        <section className="pb-16" aria-labelledby="who-heading">
          <h2 id="who-heading" className="text-3xl sm:text-4xl font-bold">Who uses it</h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">Students recording lectures, journalists transcribing interviews, teams writing meeting notes, researchers, and video creators making subtitles. Please follow local consent rules before you record other people.</p>
        </section>

        <section className="pb-16" aria-labelledby="privacy-heading">
          <h2 id="privacy-heading" className="text-3xl sm:text-4xl font-bold">Privacy</h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed">Speech recognition runs on your phone, and we never receive your audio or transcripts. They stay in the app until you export or delete them. QuietScribe uses the internet only to download language models and for Google Play purchases. Read the <Link href={quietScribe.privacyUrl} className={`font-semibold ${linkStyle}`}>privacy policy</Link>.</p>
        </section>

        <section className="pb-16" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-3xl sm:text-4xl font-bold">Questions and answers</h2>
          <div className="mt-6 divide-y divide-[#d6d1c4] dark:divide-white/15">
            {faq.map((item) => <div key={item.question} className="py-5"><h3 className="text-lg font-bold">{item.question}</h3><p className="mt-2 max-w-3xl leading-relaxed">{item.answer}</p></div>)}
          </div>
        </section>

        <p>Requires Android 10 or later. Built and supported by Tendercraft. <a href={quietScribeContactUrl()} className={`font-semibold ${linkStyle}`}>Email product support</a></p>
      </div>
    </article>
  );
}
