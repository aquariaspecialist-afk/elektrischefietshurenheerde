// Currency + duration helpers for nl-NL formatting.
const euroFmt = new Intl.NumberFormat("nl-NL", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Format a number as euro, e.g. 17.5 -> "€ 17,50". */
export function eur(n: number): string {
  return euroFmt.format(n);
}

/**
 * Smart rental price: full weeks are charged at the weekly rate, the
 * remaining days at the daily rate — but never more than one extra week.
 */
export function rentalPrice(daily: number, weekly: number, days: number): number {
  if (days <= 0) return 0;
  const weeks = Math.floor(days / 7);
  const rest = days - weeks * 7;
  return weeks * weekly + Math.min(rest * daily, weekly);
}
