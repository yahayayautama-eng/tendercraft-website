import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, Headphones, WifiOff, ShieldCheck, Check, ArrowDown } from 'lucide-react';
import { getSiteUrl } from '@/lib/site';
import { voxHuawei, voxHuaweiFaq } from '@/lib/vox-huawei';
import { HuaweiDownload, HuaweiGuides, HuaweiJsonLd } from '@/components/VoxHuawei';

const url = `${getSiteUrl()}${voxHuawei.path}`;
export const metadata: Metadata = {
  title: { absolute: 'Vox Reader for Huawei — Offline EPUB & PDF Read Aloud' },
  description: voxHuawei.description,
  alternates: { canonical: url },
  openGraph: { title: 'Vox Reader for Huawei — Your books, read aloud offline', description: voxHuawei.description, url, type: 'website', images: [{ url: `${getSiteUrl()}${voxHuawei.path}/opengraph-image`, width: 1200, height: 630, alt: 'Vox Reader for Huawei: offline reading, one hour free daily' }] },
  twitter: { card: 'summary_large_image', title: 'Vox Reader for Huawei', description: voxHuawei.description, images: [`${voxHuawei.path}/opengraph-image`] },
};

export default function HuaweiReaderPage() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'MobileApplication', '@id': `${url}#app`, name: 'Vox Reader for Huawei', applicationCategory: 'EducationalApplication', operatingSystem: 'Android 8.0 or later; compatible Huawei phone with HMS Core for Pro purchases', softwareVersion: '1.0.1', url, description: voxHuawei.description, image: `${getSiteUrl()}${voxHuawei.assets}/icon.png`, screenshot: `${getSiteUrl()}${voxHuawei.assets}/reader.png`, publisher: { '@id': `${getSiteUrl()}/#organization` }, ...(voxHuawei.storeUrl ? { installUrl: voxHuawei.storeUrl, sameAs: voxHuawei.storeUrl } : {}), offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Free download with one hour of listening daily. Optional one-time unlimited Pro purchase; regional price shown by Huawei.' }, featureList: ['On-device speech generation with bundled voices', 'DRM-free EPUB, TXT, text-based PDF and DOCX import', 'One hour of free listening per local calendar day', 'Sentence highlighting, bookmarks and saved reading progress', 'Optional one-time unlimited-listening upgrade through Huawei IAP'] },
    { '@type': 'FAQPage', mainEntity: voxHuaweiFaq.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: getSiteUrl() }, { '@type': 'ListItem', position: 2, name: 'Vox Reader for Huawei', item: url }] },
  ] };
  return <div className="bg-[#f4f3ed] text-[#172e28]">
    <HuaweiJsonLd value={schema} />
    <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 sm:py-12 space-y-20 sm:space-y-28">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#52655e]"><Link href="/" className="hover:underline">Tendercraft</Link><span aria-hidden="true">/</span><span>Vox Reader for Huawei</span><Link href="/apps/vox-reader" className="ml-auto underline underline-offset-4">Looking for Windows?</Link></nav>
      <header className="grid items-center gap-12 md:grid-cols-[1.12fr_0.88fr]">
        <div className="space-y-7">
          <div className="flex items-center gap-3"><Image src={`${voxHuawei.assets}/icon.png`} alt="Vox Reader icon" width={48} height={48} className="rounded-xl" /><p className="text-xs font-semibold uppercase tracking-[0.19em]">Vox Reader / Huawei Android</p></div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.04] tracking-[-0.045em]">Your books.<br />A voice.<br /><span className="font-display italic font-normal text-[#497361]">No Wi-Fi needed.</span></h1>
          <p className="max-w-lg text-lg leading-relaxed text-[#52605b]">Turn your own EPUB books and documents into listening time. Vox Reader generates speech on your Huawei phone, with voices included.</p>
          <div className="space-y-3"><HuaweiDownload /><p className="text-sm text-[#52605b]">One hour free each day. Optional one-time unlimited Pro.</p></div>
          <a href="#how-it-works" className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4">See how it works <ArrowDown className="size-4" /></a>
        </div>
        <figure className="relative rounded-[2rem] bg-[#dce5da] px-7 pt-8 pb-6 sm:px-12">
          <div className="mx-auto max-w-[240px] overflow-hidden rounded-[1.6rem] border-[7px] border-[#14271f] bg-[#080d16] shadow-2xl"><Image src={`${voxHuawei.assets}/reader.png`} width={1080} height={2400} sizes="240px" priority alt="Vox Reader Android reader with imported sample text and on-device playback controls" className="h-auto w-full" /></div>
          <figcaption className="mt-5 text-center text-xs leading-relaxed text-[#43594e]">Actual Android interface, captured in an emulator.<br />Read your own text; no audiobook catalogue required.</figcaption>
        </figure>
      </header>
      <section className="grid gap-6 border-y border-[#ccd6cc] py-8 sm:grid-cols-3" aria-label="Reading essentials">
        {[
          { Icon: WifiOff, title: 'Listen offline', text: 'Bundled voices generate speech on your phone after installation.' },
          { Icon: ShieldCheck, title: 'Keep your text local', text: 'Your imported books are not uploaded for speech generation.' },
          { Icon: Headphones, title: 'Try your own book first', text: 'An hour of free listening every local day. No login for free reading.' },
        ].map(({ Icon, title, text }) => <div key={title} className="space-y-3"><Icon className="size-6 text-[#497361]" /><h2 className="text-lg font-semibold">{title}</h2><p className="text-sm leading-relaxed text-[#52605b]">{text}</p></div>)}
      </section>
      <section id="how-it-works" className="grid gap-10 md:grid-cols-[0.75fr_1.25fr] scroll-mt-24">
        <div><p className="mb-3 text-xs uppercase tracking-widest text-[#52655e]">From file to listening</p><h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Bring a book.<br />Find your rhythm.</h2><p className="mt-5 text-[#52605b] leading-relaxed">Follow the sentence highlight, change the speed, save a bookmark, and return to your place.</p></div>
        <ol className="space-y-7">{[
          ['Import your text', 'Open Import, tap Choose document, and select a DRM-free EPUB, TXT, text-based PDF or DOCX file on your phone.'],
          ['Press Play', 'Open the imported book and allow the voice a moment to prepare. Use a short English sample to try the sound and controls.'],
          ['Take it offline', 'After import, switch off Wi-Fi and mobile data and try a few sentences. Reconnect for Huawei sign-in, purchase or restoration.'],
        ].map(([title, text], i) => <li key={title} className="flex gap-5"><span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#bdcdbf] text-sm">0{i + 1}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[#52605b]">{text}</p></div></li>)}</ol>
      </section>
      <section className="rounded-3xl bg-white/70 border border-[#d7ded7] p-6 sm:p-10 space-y-6">
        <div className="flex gap-4 items-start"><BookOpen className="mt-1 size-6 shrink-0" /><div><h2 className="text-2xl font-semibold tracking-tight">A short story to try</h2><p className="mt-3 text-[#52605b] leading-relaxed max-w-2xl">Download our original sample, import it as TXT, and hear how reading aloud works with a document of your own. The same file is used in our walkthroughs.</p></div></div>
        <div className="flex flex-wrap gap-3"><a href={`${voxHuawei.assets}/the-lighthouse.txt`} download className="inline-flex rounded-full border border-[#688575] px-5 py-3 text-sm font-semibold hover:bg-[#e5ebe1]">Download the sample TXT</a><a href={`${voxHuawei.assets}/the-lighthouse.epub`} download className="inline-flex rounded-full border border-[#688575] px-5 py-3 text-sm font-semibold hover:bg-[#e5ebe1]">Download the sample EPUB</a></div>
      </section>
      <section className="space-y-6" aria-labelledby="huawei-plans"><h2 id="huawei-plans" className="text-3xl sm:text-4xl font-semibold tracking-tight">Start free. Listen longer with Pro.</h2>
        <div className="grid gap-5 sm:grid-cols-2">{[
          { title: 'Free', sub: 'One hour of listening per day', items: ['DRM-free EPUB, TXT, text-based PDF and DOCX import', 'On-device voices and offline reading', 'Sentence highlighting, bookmarks and saved position', 'On-screen reading without a listening timer'] },
          { title: 'Vox Pro', sub: 'Unlimited listening · One-time purchase', items: ['Removes the Huawei daily listening limit', 'No recurring subscription', 'Purchased and restored through Huawei', 'Current regional price shown in the app'] },
        ].map((plan, i) => <div key={plan.title} className={`rounded-3xl p-7 sm:p-9 ${i ? 'bg-[#183f39] text-[#f1f4ed]' : 'border border-[#cad7cb] bg-[#e5ebe1]'}`}><h3 className="text-2xl font-semibold">{plan.title}</h3><p className={`mt-2 text-sm ${i ? 'text-[#c6d7cb]' : 'text-[#52605b]'}`}>{plan.sub}</p><ul className="mt-7 space-y-4 text-sm">{plan.items.map(item => <li className="flex items-start gap-3" key={item}><Check className="size-4 shrink-0 mt-0.5" />{item}</li>)}</ul></div>)}</div>
        <p className="max-w-3xl text-sm leading-relaxed text-[#52605b]">Pro requires a connection, HMS Core and a supported HUAWEI ID in an available region. Once ownership is retrieved, cached Pro works offline. Windows and Huawei purchases are separate. This is the AppGallery Android edition, not a HarmonyOS NEXT app.</p>
      </section>
      <HuaweiGuides />
      <section className="space-y-6" aria-labelledby="walkthroughs"><h2 id="walkthroughs" className="text-3xl sm:text-4xl font-semibold tracking-tight">Find your way around</h2><p className="max-w-3xl text-sm leading-relaxed text-[#52605b]">Silent interface walkthroughs from the signed Android release in an emulator. Idle footage is trimmed; the import walkthrough ends with a still of the imported book. These show the controls, rather than physical Huawei playback speed or voice quality.</p>
        <div className="grid gap-6 sm:grid-cols-2">{[
          { file: 'import', title: 'Choose and open an EPUB', text: 'Open Import → Choose a document, select your saved DRM-free EPUB, then open the imported book.' },
          { file: 'appearance', title: 'Find the reading themes', text: 'Open a book, tap Text appearance near the top right, then choose a reader theme or font.' },
        ].map(demo => <figure key={demo.file} className="rounded-2xl border border-[#cad7cb] p-5 bg-white/60"><div className="mx-auto max-w-[250px] overflow-hidden rounded-xl bg-[#111b19]"><video controls playsInline preload="none" poster={`${voxHuawei.assets}/${demo.file}-poster.png`} className="w-full h-auto" aria-label={`${demo.title}: silent emulator interface walkthrough`}><source src={`${voxHuawei.assets}/${demo.file}-walkthrough.mp4`} type="video/mp4" /><track default kind="captions" src={`${voxHuawei.assets}/${demo.file}-walkthrough.vtt`} srcLang="en" label="English instructions" />Your browser does not support video playback.</video></div><figcaption className="mt-5 space-y-2"><h3 className="font-semibold">{demo.title}</h3><p className="text-sm leading-relaxed text-[#52605b]">{demo.text}</p></figcaption></figure>)}</div>
      </section>
      <section className="space-y-5"><h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Before you press Play</h2><p className="max-w-3xl leading-relaxed text-[#52605b]">Use documents you own or have permission to read. DRM-protected books are not supported. Scanned PDFs need text recognition; columns and complex layouts can affect reading order. The voices are built in, making the download about 227 MB. Voice preparation and playback performance vary by phone.</p>
        <div className="divide-y divide-[#ccd6cc] border-y border-[#ccd6cc]">{voxHuaweiFaq.map(f => <details key={f.question} className="group py-5"><summary className="cursor-pointer font-semibold leading-relaxed focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183f39]">{f.question}</summary><p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#52605b]">{f.answer}</p></details>)}</div>
      </section>
      <section className="rounded-3xl bg-[#dce5da] p-8 sm:p-12 text-center space-y-5"><h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Give your next chapter a voice.</h2><p className="text-[#52605b]">Try the free hour with a book you already want to read.</p><HuaweiDownload /><p className="text-xs text-[#52655e]">Built and supported by Tendercraft.</p></section>
      <footer className="flex flex-wrap gap-5 text-sm text-[#52655e]"><a className="underline underline-offset-4" href="mailto:hello@tendercrafthq.com?subject=Vox%20Reader%20Huawei%20support">Huawei app support</a><Link className="underline underline-offset-4" href={`${voxHuawei.path}/huawei-id-pro-restore`}>Sign-in and restore help</Link><Link className="underline underline-offset-4" href="/apps/vox-reader">Windows edition</Link><span className="sm:ml-auto">Updated 12 November 2026</span></footer>
    </div>
  </div>;
}
