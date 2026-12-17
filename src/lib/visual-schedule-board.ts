/** Public claims for the Visual Schedule Board page. Set amazonUrl and availability only after verifying the public store URL. */
export const visualScheduleBoard = {
  name: 'Visual Schedule Board',
  path: '/apps/visual-schedule-board',
  availability: 'available' as 'coming-soon' | 'available',
  amazonUrl: 'https://www.amazon.com/dp/B0HMPSPSJH' as string | null,
  playUrl: 'https://play.google.com/store/apps/details?id=com.tendercraft.visualscheduleboard' as string | null,
  playPackage: 'com.tendercraft.visualscheduleboard',
  unlockPriceUsd: '5.99',
  supportEmail: 'hello@tendercrafthq.com',
  privacyUrl: '/visual-schedule-board/privacy.html',
  updatedAt: '2026-12-17',
  pictureCount: 236,
  freeChildren: 1,
  freeRoutines: 2,
} as const;

export function visualScheduleContactUrl(subject = 'Visual Schedule Board question') {
  return `mailto:${visualScheduleBoard.supportEmail}?subject=${encodeURIComponent(subject)}`;
}
