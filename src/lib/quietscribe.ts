/** Public claims for the QuietScribe page. Keep in line with the Google Play listing. */
export const quietScribe = {
  name: 'QuietScribe',
  path: '/apps/quietscribe',
  packageName: 'com.quietscribe.app',
  playUrl: 'https://play.google.com/store/apps/details?id=com.quietscribe.app',
  supportEmail: 'info@tendercrafthq.com',
  privacyUrl: '/privacy',
  freeMinutesPerFile: 15,
  languageCount: 99,
  modelSizeMb: 104,
  updatedAt: '2026-12-22',
} as const;

export function quietScribeContactUrl(subject = 'QuietScribe question') {
  return `mailto:${quietScribe.supportEmail}?subject=${encodeURIComponent(subject)}`;
}
