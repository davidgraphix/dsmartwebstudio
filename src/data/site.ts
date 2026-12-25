/**
 * Single source of truth for brand, contact and navigation data.
 * Nothing in this file should be duplicated inside components.
 */

export const SITE = {
  name: "DSmart Web Studio",
  shortName: "DSmart",
  legalName: "DSmart Web Studio",
  tagline: "Websites, stores and web applications for ambitious businesses.",
  description:
    "DSmart Web Studio is a remote web design and development agency building business websites, e-commerce stores and custom web applications for businesses in the US, UK and worldwide.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.dsmartwebstudio.xyz").replace(/\/$/, ""),
  locale: "en_US",
  alternateLocale: ["en_GB"],
  email: "dsmartwebstudio@gmail.com",
  /** ISO codes for the markets served. The studio works remotely in all of them. */
  areaServed: [
    { code: "US", name: "United States" },
    { code: "GB", name: "United Kingdom" },
    { code: "CA", name: "Canada" },
    { code: "AU", name: "Australia" },
  ],
} as const;

/** International display format vs. E.164 used for click-to-chat links. */
export const WHATSAPP_NUMBERS = [
  { label: "+234 816 049 9031", e164: "2348160499031" },
  { label: "+234 903 517 7568", e164: "2349035177568" },
] as const;

export const PRIMARY_WHATSAPP = WHATSAPP_NUMBERS[0];

export const SOCIAL_LINKS = [
  { name: "TikTok", href: "https://www.tiktok.com/@dsmartwebstudio", handle: "@dsmartwebstudio" },
  { name: "Instagram", href: "https://www.instagram.com/dsmartwebstudio", handle: "@dsmartwebstudio" },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61594092998047",
    handle: "DSmart Web Studio",
  },
] as const;

export type NavItem = {
  label: string;
  href: string;
  /** Home-page section that highlights this item while it is in view. */
  section?: string;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "/services", section: "services" },
  { label: "Work", href: "/work", section: "work" },
  { label: "Process", href: "/#process", section: "process" },
  { label: "Pricing", href: "/#pricing", section: "pricing" },
  { label: "About", href: "/#about", section: "about" },
];

export const FOOTER_NAV: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Our work", href: "/work" },
  { label: "Process", href: "/#process" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export const LEGAL_NAV: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

/** Default pre-filled click-to-chat message. */
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello DSmart Web Studio, I found your website and I'd like to discuss a project.";
