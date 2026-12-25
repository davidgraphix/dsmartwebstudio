/**
 * Currency configuration.
 *
 * Prices are published in US dollars and British pounds. Each figure is set
 * by hand in `data/pricing.ts`; there is no conversion and no exchange rate.
 */

export type CurrencyCode = "USD" | "GBP";

export type Currency = {
  code: CurrencyCode;
  symbol: string;
  label: string;
};

export const DEFAULT_CURRENCY: CurrencyCode = "USD";

export const CURRENCIES: Record<CurrencyCode, Currency> = {
  USD: { code: "USD", symbol: "$", label: "US dollars" },
  GBP: { code: "GBP", symbol: "£", label: "British pounds" },
};

export const CURRENCY_LIST: Currency[] = Object.values(CURRENCIES);

/** Countries and territories quoted in pounds. Everywhere else sees dollars. */
const STERLING_COUNTRIES = new Set(["GB", "GG", "IM", "JE", "GI"]);

export function currencyForCountry(countryCode: string): CurrencyCode {
  return STERLING_COUNTRIES.has(countryCode.toUpperCase()) ? "GBP" : "USD";
}

/** Primary markets first, then alphabetical. */
export const COUNTRIES: { code: string; name: string }[] = [
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "CA", name: "Canada" },
  { code: "AU", name: "Australia" },
  { code: "AT", name: "Austria" },
  { code: "BE", name: "Belgium" },
  { code: "DK", name: "Denmark" },
  { code: "FI", name: "Finland" },
  { code: "FR", name: "France" },
  { code: "DE", name: "Germany" },
  { code: "GH", name: "Ghana" },
  { code: "HK", name: "Hong Kong" },
  { code: "IN", name: "India" },
  { code: "IE", name: "Ireland" },
  { code: "IT", name: "Italy" },
  { code: "KE", name: "Kenya" },
  { code: "MT", name: "Malta" },
  { code: "NL", name: "Netherlands" },
  { code: "NZ", name: "New Zealand" },
  { code: "NG", name: "Nigeria" },
  { code: "NO", name: "Norway" },
  { code: "PT", name: "Portugal" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "SG", name: "Singapore" },
  { code: "ZA", name: "South Africa" },
  { code: "ES", name: "Spain" },
  { code: "SE", name: "Sweden" },
  { code: "CH", name: "Switzerland" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "OTHER", name: "Other" },
];
