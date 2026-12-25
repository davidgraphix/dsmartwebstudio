export type ServiceIcon =
  | "browser"
  | "cart"
  | "app-window"
  | "pen"
  | "search"
  | "shield";

/** Options offered by the enquiry form. The API validates against this list. */
export const QUOTE_SERVICE_OPTIONS = [
  "Business Website",
  "E-commerce",
  "Custom Web Application",
  "Website Redesign",
  "SEO Optimization",
  "Website Maintenance",
  "Mobile App",
  "UI/UX Design",
  "Other",
] as const;

export type QuoteServiceOption = (typeof QUOTE_SERVICE_OPTIONS)[number];

export type Service = {
  /** URL segment under /services. Changing it breaks a public URL. */
  slug: string;
  title: string;
  /** Title-tag wording, chosen for search intent. */
  seoTitle: string;
  seoDescription: string;
  /** Page headline. */
  headline: string;
  summary: string;
  /** The business problem this service exists to solve. */
  problem: string;
  approach: string;
  icon: ServiceIcon;
  deliverables: { title: string; body: string }[];
  /** Who tends to need this. */
  goodFit: string[];
  /** Slugs from data/projects.ts that genuinely demonstrate the service. */
  relatedProjects: string[];
  quoteService: QuoteServiceOption;
  /** How the service is priced, in words. Figures live in data/pricing.ts. */
  pricingNote: string;
};

export const SERVICES: Service[] = [
  {
    slug: "business-website-development",
    title: "Business Website Development",
    seoTitle: "Professional Business Website Design & Development",
    seoDescription:
      "Professional website design and development for service businesses, companies and startups in the US, UK and worldwide. Fixed scope, starting from $750 / £600.",
    headline: "A business website that earns trust before the first call.",
    summary: "Professional websites for service businesses, companies and startups.",
    problem:
      "People check your website before they contact you. If it is slow, vague or dated, they move on to a competitor and you never hear about it.",
    approach:
      "We start with what a visitor needs to know before they will get in touch, then design and build the pages around it. You get a fast, custom-built site with a clear route from first visit to enquiry.",
    icon: "browser",
    deliverables: [
      { title: "Structure and messaging", body: "A page plan built around the questions your customers ask before they buy." },
      { title: "Custom design", body: "An interface designed for your brand, not adapted from a template." },
      { title: "Enquiry flow", body: "Contact and quote forms that reach your inbox, with validation and spam protection." },
      { title: "Search foundations", body: "Page titles, descriptions, structured data and a sitemap, in place at launch." },
    ],
    goodFit: [
      "Service businesses that rely on enquiries or bookings",
      "Startups that need to look credible to customers and partners",
      "Established companies whose site no longer reflects the business",
    ],
    relatedProjects: ["riseclear", "global-ease-hr"],
    quoteService: "Business Website",
    pricingNote: "Most business websites fit our Starter, Business or Premium packages.",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    seoTitle: "E-commerce Website Development",
    seoDescription:
      "E-commerce website development for growing brands: product catalogues, checkout, payment integrations and order management, built around how you sell.",
    headline: "An online store that is easy to buy from and easy to run.",
    summary: "Online stores, product catalogues, shopping experiences and payment integrations.",
    problem:
      "Shoppers leave when products are hard to find or checkout feels uncertain. Behind the scenes, orders tracked across inboxes and spreadsheets cost your team hours.",
    approach:
      "We design the path from product discovery to payment, then build the management side your team needs to keep products, prices and orders current without calling a developer.",
    icon: "cart",
    deliverables: [
      { title: "Product catalogue", body: "Categories, search and product pages with their own indexable URLs." },
      { title: "Cart and checkout", body: "A short, clear checkout that works as well on a phone as on a laptop." },
      { title: "Payment integration", body: "Connection to a payment provider that supports your country and currency." },
      { title: "Order management", body: "Tools for your team to manage products, stock and orders in one place." },
    ],
    goodFit: [
      "Retailers moving from social or in-person sales to a store of their own",
      "Brands with a large or specification-based catalogue",
      "Businesses that take orders by quote rather than fixed price",
    ],
    relatedProjects: ["printpalash", "summy-solutions"],
    quoteService: "E-commerce",
    pricingNote: "Stores vary widely in size, so each one is quoted after a short consultation.",
  },
  {
    slug: "custom-web-application-development",
    title: "Custom Web Applications",
    seoTitle: "Custom Web Application Development",
    seoDescription:
      "Custom web application development: business dashboards, management systems, SaaS platforms and tailored software built around your workflow.",
    headline: "Software shaped around how your business works.",
    summary: "Business dashboards, management systems, SaaS platforms and tailored software solutions.",
    problem:
      "Off-the-shelf tools rarely match your process, so teams fill the gaps with spreadsheets and manual work. That slows people down and lets errors through.",
    approach:
      "We map the workflow first, then agree a first version that solves the most expensive problem. From there we build in stages you can see and test.",
    icon: "app-window",
    deliverables: [
      { title: "Requirements and process mapping", body: "A written scope that describes who does what, and what the system must handle." },
      { title: "Accounts and permissions", body: "Secure sign-in with role-based access for staff, clients or customers." },
      { title: "Dashboards and reporting", body: "The figures your team needs, with exports where they are useful." },
      { title: "Integrations", body: "Connections to the third-party services and APIs you already use." },
    ],
    goodFit: [
      "Teams running operations from spreadsheets",
      "Founders building a first SaaS product",
      "Companies that need an internal dashboard or client portal",
    ],
    relatedProjects: ["blackcircle", "printpalash"],
    quoteService: "Custom Web Application",
    pricingNote: "Applications are quoted individually once we understand the workflow.",
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    seoTitle: "Website Redesign Services",
    seoDescription:
      "Website redesign services for businesses with an outdated site: clearer structure, better user experience, stronger conversion flows and URLs handled with care.",
    headline: "Keep what works. Fix what is costing you customers.",
    summary:
      "Modernization of outdated websites, improved user experience and better conversion flows.",
    problem:
      "An outdated site undersells a good business. It may still get visitors, but if it is hard to use on a phone or unclear about the next step, those visitors do not become enquiries.",
    approach:
      "We review the current site first: what people come for, where they get stuck and which pages already bring in search traffic. Then we redesign around the evidence and protect the URLs that matter.",
    icon: "pen",
    deliverables: [
      { title: "Site review", body: "A page-by-page look at structure, content, speed and usability." },
      { title: "New interface", body: "A current, consistent design that works across phone, tablet and desktop." },
      { title: "Better conversion flow", body: "Clear next steps on every page, with fewer obstacles between interest and enquiry." },
      { title: "Careful migration", body: "Content moved across, with redirects planned for any URL that changes." },
    ],
    goodFit: [
      "Sites that are difficult to use on mobile",
      "Businesses that have outgrown their original website",
      "Teams that cannot update their current site themselves",
    ],
    relatedProjects: ["global-ease-hr", "riseclear"],
    quoteService: "Website Redesign",
    pricingNote:
      "Redesigns usually follow our website packages, depending on page count and how much content moves across.",
  },
  {
    slug: "seo-optimization",
    title: "SEO Optimization",
    seoTitle: "SEO Optimization & Technical SEO Services",
    seoDescription:
      "Technical SEO, on-page optimization and website structure improvements that help search engines understand your site. Honest advice, no ranking guarantees.",
    headline: "Help the right people find you in search.",
    summary:
      "Technical SEO, on-page optimization, website structure and search visibility improvements.",
    problem:
      "A good website that search engines cannot read properly stays invisible. Missing metadata, slow pages and tangled structure keep you out of the results your customers see.",
    approach:
      "We audit how search engines currently see your site, fix the technical faults first, then improve the pages that match what your customers search for.",
    icon: "search",
    deliverables: [
      { title: "Technical audit and fixes", body: "Indexing, canonical URLs, sitemaps, redirects and crawl errors." },
      { title: "On-page optimization", body: "Titles, headings, copy structure and internal links, page by page." },
      { title: "Structured data", body: "Markup that describes your business, services and content accurately." },
      { title: "Search Console setup", body: "Verified and configured, so you can see your own search data." },
    ],
    goodFit: [
      "Businesses that do not appear for the services they offer",
      "Sites that lost visibility after a redesign or migration",
      "New websites that need sound foundations",
    ],
    relatedProjects: ["printpalash", "riseclear"],
    quoteService: "SEO Optimization",
    pricingNote:
      "SEO foundations are part of every website we build. Work on an existing site is quoted after a review.",
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance",
    seoTitle: "Website Maintenance & Support Services",
    seoDescription:
      "Website maintenance and support: updates, bug fixes, performance monitoring and ongoing technical help from a remote web development team.",
    headline: "Someone to look after the site once it is live.",
    summary: "Updates, bug fixes, performance monitoring and ongoing technical support.",
    problem:
      "Websites age. Dependencies fall behind, forms stop working and pages slow down, often without anyone noticing until a customer mentions it.",
    approach:
      "We agree what needs watching and how often, then handle updates, fixes and small improvements. You have one point of contact instead of a search for a developer each time.",
    icon: "shield",
    deliverables: [
      { title: "Updates", body: "Framework, dependency and content updates, tested before release." },
      { title: "Bug fixes", body: "Problems investigated and resolved, with a plain explanation of the cause." },
      { title: "Performance monitoring", body: "Regular checks on speed, uptime and key journeys such as your contact form." },
      { title: "Technical support", body: "Help with small changes and advice before larger ones." },
    ],
    goodFit: [
      "Businesses without an in-house developer",
      "Owners whose original developer is no longer available",
      "Sites that change often and need a reliable pair of hands",
    ],
    relatedProjects: [],
    quoteService: "Website Maintenance",
    pricingNote:
      "Maintenance is quoted by the size of the site and the level of support you need.",
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
