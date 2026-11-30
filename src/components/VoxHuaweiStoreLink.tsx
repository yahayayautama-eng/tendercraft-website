'use client';

import { ArrowUpRight } from 'lucide-react';

/** Uses the site's existing Clarity setup; no book text, account or purchase data. */
export function VoxHuaweiStoreLink({ href, className }: { href: string; className: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={() => {
    const analytics = (window as Window & { clarity?: (...args: string[]) => void }).clarity;
    analytics?.('event', 'vox_huawei_appgallery_click');
  }}>Get Vox Reader on AppGallery <ArrowUpRight className="size-4" /></a>;
}
