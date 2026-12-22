/** Public claims for the CutList Workshop page. Set playUrl and availability only after the Google Play listing is live. */
export const cutlistWorkshop = {
  name: 'CutList Workshop',
  path: '/apps/cutlist-workshop',
  availability: 'available' as 'coming-soon' | 'available',
  playUrl: 'https://play.google.com/store/apps/details?id=com.tendercraft.cutlist' as string | null,
  /** YouTube video id of the promo video, once uploaded. */
  youtubeId: null as string | null,
  unlockPriceUsd: '14.99',
  supportEmail: 'hello@tendercrafthq.com',
  privacyUrl: '/cutlist-workshop/privacy.html',
  updatedAt: '2026-12-22',
} as const;

export function cutlistContactUrl(subject = 'CutList Workshop question') {
  return `mailto:${cutlistWorkshop.supportEmail}?subject=${encodeURIComponent(subject)}`;
}
