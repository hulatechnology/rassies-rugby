// All prices are stored in US dollars and converted for display.
// PLACEHOLDER rates: replace with the rates the business wants to quote at.
export type Currency = "USD" | "GBP" | "EUR";

export const CURRENCIES: { code: Currency; symbol: string; label: string }[] = [
  { code: "USD", symbol: "$", label: "US Dollar" },
  { code: "GBP", symbol: "£", label: "British Pound" },
  { code: "EUR", symbol: "€", label: "Euro" },
];

const RATE_FROM_USD: Record<Currency, number> = {
  USD: 1,
  GBP: 0.79,
  EUR: 0.93,
};

// Group discounts, by number of people travelling (players, staff and supporters together).
// PLACEHOLDER percentages: the tiers (30+, 50+, 80+) are confirmed, the percentages are not.
export const GROUP_TIERS: { min: number; label: string; discount: number }[] = [
  { min: 1, label: "Up to 29 people", discount: 0 },
  { min: 30, label: "30 to 49 people", discount: 0.05 },
  { min: 50, label: "50 to 79 people", discount: 0.1 },
  { min: 80, label: "80+ people", discount: 0.15 },
];

export function tierFor(groupSize: number) {
  return [...GROUP_TIERS].reverse().find((t) => groupSize >= t.min) ?? GROUP_TIERS[0];
}

export function convert(usd: number, currency: Currency): number {
  const raw = usd * RATE_FROM_USD[currency];
  // Whole numbers only; round to the nearest 5 above 50 so prices look set, not calculated
  return raw >= 50 ? Math.round(raw / 5) * 5 : Math.round(raw);
}

export function formatMoney(usd: number, currency: Currency, discount = 0): string {
  const amount = convert(usd * (1 - discount), currency);
  const symbol = CURRENCIES.find((c) => c.code === currency)!.symbol;
  return `${symbol}${amount.toLocaleString("en-GB")}`;
}

// Best guess at a visitor's currency from their browser language
export function guessCurrency(locale: string | undefined): Currency {
  if (!locale) return "USD";
  const l = locale.toLowerCase();
  if (l === "en-gb" || l.endsWith("-gb")) return "GBP";
  if (l.startsWith("fr") || l.startsWith("it") || l === "en-ie" || l === "ga-ie") return "EUR";
  return "USD";
}
