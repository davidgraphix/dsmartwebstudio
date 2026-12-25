import { CURRENCIES, type CurrencyCode } from "./config";

type Amounts = Record<CurrencyCode, number>;

const NUMBER = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function formatAmount(amount: number, currency: CurrencyCode): string {
  return `${CURRENCIES[currency].symbol}${NUMBER.format(amount)}`;
}

/** "$1,500 / £1,200" — both published prices side by side. */
export function formatPair(amounts: Amounts): string {
  return `${formatAmount(amounts.USD, "USD")} / ${formatAmount(amounts.GBP, "GBP")}`;
}

/** "$1,500 – $2,500", "$10,000+", or "Not sure yet" when no range is set. */
export function formatBudget(
  band: { min: Amounts | null; max: Amounts | null },
  currency: CurrencyCode,
): string {
  if (!band.min) return "Not sure yet";
  const min = formatAmount(band.min[currency], currency);
  return band.max ? `${min} – ${formatAmount(band.max[currency], currency)}` : `${min}+`;
}
