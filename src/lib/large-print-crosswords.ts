/** US product identity and ASIN verified in the public Amazon listing October 25, 2026.
 * UK package link follows Amazon's documented format; regional availability may differ.
 */
export const largePrintCrosswords = {
  name: 'Large Print Crosswords',
  path: '/apps/large-print-crosswords',
  availability: 'published' as 'coming-soon' | 'published',
  amazonUrl: 'https://www.amazon.com/dp/B0HMRD2PNV' as string | null,
  asin: 'B0HMRD2PNV',
  amazonUkUrl: 'https://www.amazon.co.uk/gp/mas/dl/android?p=com.largeprintcrosswords',
  publishedAt: '2026-10-15',
  supportEmail: 'hello@tendercrafthq.com',
  privacyUrl: '/large-print-crosswords/privacy.html',
  updatedAt: '2026-12-08',
  /** Version 1.4.0 (submitted 2026-12-08) makes it a paid app again: one US price, all 150 puzzles open, no in-app purchase.
   * Versions 1.2.0 to 1.3.2 were free with a one-time unlock. */
  priceUsd: '2.99',
  /** Fire tablets selected in the Amazon console for version 1.3.1 (Fire OS 7 and 8). */
  supportedTablets: [
    'Fire 7 (2019)', 'Fire 7 (2022)',
    'Fire HD 8 (2018)', 'Fire HD 8 (2020)', 'Fire HD 8 (2022)', 'Fire HD 8 Plus (2022)', 'Fire HD 8 (2024)',
    'Fire HD 10 (2019)', 'Fire HD 10 (2021)', 'Fire HD 10 Plus (2021)', 'Fire HD 10 (2023)',
    'Fire Max 11 (2023)',
  ],
  libraryPuzzles: 120,
  dailyRotationPuzzles: 30,
} as const;

export function crosswordContactUrl(subject = 'Large Print Crosswords device availability') {
  return `mailto:${largePrintCrosswords.supportEmail}?subject=${encodeURIComponent(subject)}`;
}
