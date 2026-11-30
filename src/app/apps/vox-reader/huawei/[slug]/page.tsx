import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSiteUrl } from '@/lib/site';
import { voxHuawei, voxHuaweiGuides } from '@/lib/vox-huawei';
import { HuaweiDownload, HuaweiGuides, HuaweiJsonLd } from '@/components/VoxHuawei';

export const dynamicParams = false;
export function generateStaticParams() { return voxHuaweiGuides.map(g => ({ slug: g.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = voxHuaweiGuides.find(g => g.slug === slug);
  if (!g) notFound();
  const url = `${getSiteUrl()}${voxHuawei.path}/${slug}`;
  return { title: { absolute: `${g.title} | Tendercraft` }, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: 'article', images: [`${getSiteUrl()}${voxHuawei.path}/opengraph-image`] }, twitter: { card: 'summary_large_image', title: g.title, description: g.description, images: [`${voxHuawei.path}/opengraph-image`] } };
}
export default async function HuaweiGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = voxHuaweiGuides.find(g => g.slug === slug);
  if (!g) notFound();
  const url = `${getSiteUrl()}${voxHuawei.path}/${slug}`;
  return <article className="bg-[#f4f3ed] text-[#172e28]"><div className="mx-auto max-w-5xl px-5 sm:px-8 py-10 sm:py-16 space-y-12">
    <HuaweiJsonLd value={{ '@context': 'https://schema.org', '@graph': [
      { '@type': 'Article', '@id': `${url}#article`, headline: g.title, description: g.description, datePublished: voxHuawei.updatedAt, dateModified: voxHuawei.updatedAt, author: { '@id': `${getSiteUrl()}/#organization` }, publisher: { '@id': `${getSiteUrl()}/#organization` }, mainEntityOfPage: url, image: `${getSiteUrl()}${voxHuawei.path}/opengraph-image`, about: { '@id': `${getSiteUrl()}${voxHuawei.path}#app` } },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: getSiteUrl() }, { '@type': 'ListItem', position: 2, name: 'Vox Reader for Huawei', item: `${getSiteUrl()}${voxHuawei.path}` }, { '@type': 'ListItem', position: 3, name: g.title, item: url }] },
    ] }} />
    <nav aria-label="Breadcrumb" className="flex flex-wrap gap-3 text-sm"><Link className="underline underline-offset-4" href={voxHuawei.path}>Vox Reader for Huawei</Link><span aria-hidden="true">/</span><span>Reading guides</span></nav>
    <header className="max-w-3xl space-y-5"><p className="text-xs uppercase tracking-widest text-[#52655e]">12 November 2026 · By Tendercraft, maker of Vox Reader</p><h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">{g.title}</h1><p className="text-lg leading-relaxed text-[#52605b]">{g.description}</p></header>
    <section className="max-w-3xl rounded-2xl border border-[#c2d2c2] bg-[#e5ebe1] p-6 sm:p-8" aria-label="Quick answer"><h2 className="font-semibold">The short answer</h2><p className="mt-3 leading-relaxed">{g.answer}</p></section>
    <nav aria-label="On this page" className="max-w-3xl rounded-2xl border border-[#d7ded7] p-6"><h2 className="font-semibold mb-3">On this page</h2><ol className="list-decimal pl-5 space-y-2 text-sm">{g.sections.map((s, i) => <li key={s.title}><a className="underline underline-offset-4" href={`#step-${i + 1}`}>{s.title}</a></li>)}</ol></nav>
    <div className="max-w-3xl space-y-12">{g.sections.map((s, i) => <section key={s.title} id={`step-${i + 1}`} className="scroll-mt-24 space-y-4"><h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">{s.title}</h2>{s.paragraphs.map(p => <p className="text-base sm:text-lg leading-relaxed text-[#445950]" key={p}>{p}</p>)}{s.steps && <ol className="list-decimal space-y-4 pl-6 text-base sm:text-lg leading-relaxed">{s.steps.map(step => <li key={step}>{step}</li>)}</ol>}</section>)}</div>
    <aside className="max-w-3xl rounded-2xl bg-white/70 border border-[#d7ded7] p-6 space-y-4"><h2 className="text-xl font-semibold">Try a small document first</h2><p className="text-[#52605b] leading-relaxed">Our original short story is free to use for testing Vox Reader. Download it, then use Import → Choose document in the app.</p><a download href={`${voxHuawei.assets}/the-lighthouse.txt`} className="inline-flex underline underline-offset-4 font-semibold">Download the sample TXT</a><p className="text-sm text-[#52605b]">This guide describes the Huawei AppGallery Android edition. Device menus can differ. It is written by the app’s publisher and is not an independent review.</p></aside>
    <div className="rounded-3xl bg-[#dce5da] p-8 space-y-5"><h2 className="text-2xl font-semibold">Try Vox Reader on your Huawei phone</h2><p className="text-[#52605b]">One hour of listening free daily. Optional one-time unlimited Pro.</p><HuaweiDownload /><p><Link className="text-sm underline underline-offset-4" href={voxHuawei.path}>See compatibility, free allowance and FAQs</Link></p></div>
    <HuaweiGuides except={slug} />
  </div></article>;
}
