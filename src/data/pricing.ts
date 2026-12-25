import type { CurrencyCode } from "@/lib/currency/config";
import type { QuoteServiceOption } from "./services";

/**
 * Pricing architecture.
 *
 * Each package carries its own USD and GBP starting price. These are set
 * independently: nothing on the site converts one currency into the other, so
 * no exchange rate is ever implied. Editing a figure here updates the pricing
 * section, the FAQ and the structured data.
 */

export type Money = Record<CurrencyCode, number>;

export type PricingTier = {
  id: string;
  name: string;
  /** Starting price per currency. */
  from: Money;
  description: string;
  features: string[];
  /** Highlighted card. Only one tier should set this. */
  featured?: boolean;
  ctaLabel: string;
  /** Pre-selects a service in the enquiry form. */
  quoteService: QuoteServiceOption;
  timeline: string;
};

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    from: { USD: 750, GBP: 600 },
    description: "A professional website for a small business or a new venture.",
    features: [
      "Professional business website",
      "Up to five pages",
      "Responsive design",
      "Contact form",
      "Basic on-page SEO",
      "Deployment",
    ],
    ctaLabel: "Enquire about Starter",
    quoteService: "Business Website",
    timeline: "Typically 1–2 weeks",
  },
  {
    id: "business",
    name: "Business",
    from: { USD: 1500, GBP: 1200 },
    description: "A more extensive website for companies that rely on it for leads.",
    features: [
      "Up to ten pages",
      "Custom UI/UX design",
      "Enhanced SEO foundations",
      "Lead generation features",
      "Analytics integration",
      "Deployment",
    ],
    featured: true,
    ctaLabel: "Enquire about Business",
    quoteService: "Business Website",
    timeline: "Typically 2–4 weeks",
  },
  {
    id: "premium",
    name: "Premium",
    from: { USD: 2500, GBP: 2000 },
    description: "An advanced website with functionality built for your business.",
    features: [
      "Advanced website experience",
      "Custom functionality",
      "Advanced integrations",
      "Enhanced conversion optimization",
      "Performance optimization",
      "Deployment and handover",
    ],
    ctaLabel: "Enquire about Premium",
    quoteService: "Business Website",
    timeline: "Timeline agreed during scoping",
  },
];

/** Included with every project, shown under the pricing grid. */
export const PRICING_INCLUDED = [
  "Responsive on phone, tablet and desktop",
  "Search-engine-ready markup",
  "Post-launch support window",
  "Guidance on managing your site",
];

/** Costs a client should not assume are covered by a starting price. */
export const PRICING_EXCLUDED = [
  "Domain registration and hosting fees",
  "Third-party licences and subscriptions",
  "Copywriting, photography and video",
  "Ongoing maintenance and advertising spend",
];

/** Budget ranges for the enquiry form, set per currency like the packages. */
export type BudgetBand = {
  id: string;
  min: Money | null;
  /** `null` means open-ended. */
  max: Money | null;
};

export const BUDGET_BANDS: BudgetBand[] = [
  { id: "band-1", min: { USD: 750, GBP: 600 }, max: { USD: 1500, GBP: 1200 } },
  { id: "band-2", min: { USD: 1500, GBP: 1200 }, max: { USD: 2500, GBP: 2000 } },
  { id: "band-3", min: { USD: 2500, GBP: 2000 }, max: { USD: 5000, GBP: 4000 } },
  { id: "band-4", min: { USD: 5000, GBP: 4000 }, max: { USD: 10000, GBP: 8000 } },
  { id: "band-5", min: { USD: 10000, GBP: 8000 }, max: null },
  { id: "unsure", min: null, max: null },
];

export const TIMELINE_OPTIONS = [
  "ASAP",
  "1–2 weeks",
  "1 month",
  "2–3 months",
  "Flexible",
] as const;

export type TimelineOption = (typeof TIMELINE_OPTIONS)[number];
