import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { VoxHuaweiStoreLink } from '@/components/VoxHuaweiStoreLink';
import { voxHuawei, voxHuaweiGuides } from '@/lib/vox-huawei';

export function HuaweiDownload({ className = '' }: { className?: string }) {
  if (!voxHuawei.storeUrl) return <p>Search AppGallery for Vox Reader by Yahaya Yautama.</p>;
  return <VoxHuaweiStoreLink href={voxHuawei.storeUrl} className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#183f39] px-6 py-3.5 font-semibold text-white hover:bg-[#24594f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183f39] ${className}`} />;
}

export function HuaweiGuides({ except }: { except?: string }) {
  return <section className="space-y-5" aria-labelledby="huawei-guides">
    <div className="flex items-baseline justify-between gap-4"><h2 id="huawei-guides" className="text-2xl sm:text-3xl font-semibold tracking-tight">A little help getting started</h2><span className="text-xs uppercase tracking-widest text-[#52655e]">Huawei guides</span></div>
    <div className="grid gap-4 md:grid-cols-3">{voxHuaweiGuides.filter(g => g.slug !== except).map(g => <Link key={g.slug} href={`${voxHuawei.path}/${g.slug}`} className="group flex flex-col gap-4 rounded-2xl border border-[#d7ded7] bg-white/60 p-6 hover:border-[#648a7a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#183f39]">
      <h3 className="font-semibold leading-snug">{g.title}</h3><p className="text-sm leading-relaxed text-[#52605b]">{g.description}</p><span className="mt-auto flex items-center gap-2 text-sm font-semibold text-[#183f39]">Read the guide <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
    </Link>)}</div>
  </section>;
}

export function HuaweiJsonLd({ value }: { value: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, '\\u003c') }} />;
}
