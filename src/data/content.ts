import { formatPair } from "@/lib/currency/format";
import { PRICING_TIERS } from "./pricing";

/** Editorial content blocks used across the marketing sections. */

/** What the studio does on every build. No client logos, no invented metrics. */
export const CAPABILITIES = [
  {
    title: "Design and engineering together",
    detail: "The people who design your site also build it, so nothing is lost in a handover.",
    icon: "pen",
  },
  {
    title: "Built with modern tools",
    detail: "Next.js, React and TypeScript, chosen for speed and long-term maintainability.",
    icon: "code",
  },
  {
    title: "Ready for search",
    detail: "Metadata, structured data and sitemaps are part of the build, not an extra.",
    icon: "search",
  },
  {
    title: "Made for every screen",
    detail: "Designed and tested for phones first, then tablets and desktops.",
    icon: "devices",
  },
] as const;

export const POSITIONING_ROWS = [
  { basic: "Looks good", better: "Looks good and leads somewhere" },
  { basic: "Online presence", better: "Search visibility" },
  { basic: "Static pages", better: "Business functionality" },
  { basic: "No data", better: "Analytics and insight" },
  { basic: "Changes need a developer", better: "Your team can manage it" },
  { basic: "Build and forget", better: "Continuous improvement" },
] as const;

export const DIFFERENTIATORS = [
  {
    title: "You know the scope before we start",
    body: "Deliverables, timeline and payment schedule are confirmed in writing before any work begins.",
  },
  {
    title: "Set up for remote work",
    body: "Everything runs online, with clear written updates, so a different time zone does not slow you down.",
  },
  {
    title: "Custom-built, not templated",
    body: "Your site is designed and coded for your business. No page builders, no recycled themes.",
  },
  {
    title: "You own the result",
    body: "On full payment, the final deliverables are yours.",
  },
  {
    title: "Straight answers",
    body: "If something is not worth paying for, we say so. We do not promise rankings or results nobody can guarantee.",
  },
  {
    title: "Support after launch",
    body: "Every project includes a support window, with ongoing maintenance available when you need it.",
  },
] as const;

export const SEO_CHECKLIST = [
  "Technical SEO",
  "Metadata",
  "Structured data",
  "Sitemap",
  "Robots.txt",
  "Canonical URLs",
  "Google Search Console",
  "Indexing",
  "Page performance",
  "Mobile optimization",
  "Internal linking",
  "Search-friendly architecture",
] as const;

export const DASHBOARD_CAPABILITIES = [
  "Products",
  "Orders",
  "Customers",
  "Blog posts",
  "Services",
  "Employees",
  "Applications",
  "Content",
  "Analytics",
  "Notifications",
  "Business operations",
] as const;

export const PROCESS_STEPS = [
  {
    title: "Discover",
    body: "You tell us about the business, the audience and the goal. We ask the awkward questions early.",
    outcome: "A shared understanding of the problem",
  },
  {
    title: "Scope",
    body: "We define pages, features and technology, then confirm the price and timeline in writing.",
    outcome: "A fixed scope and quotation",
  },
  {
    title: "Design",
    body: "We design the interface and user journey. You review it before development starts.",
    outcome: "An approved design",
  },
  {
    title: "Build and test",
    body: "We develop the site, then check it for responsiveness, speed, accessibility and function.",
    outcome: "A working site to review",
  },
  {
    title: "Launch and support",
    body: "We deploy, set up search and analytics, and stay on hand once the site is live.",
    outcome: "A live site, with someone behind it",
  },
] as const;

export const ABOUT_POINTS = [
  {
    label: "What we build",
    body: "Business websites, e-commerce stores, dashboards and custom web applications.",
  },
  {
    label: "Who we work with",
    body: "Businesses, entrepreneurs and startups in the US, the UK, Canada, Australia and beyond.",
  },
  {
    label: "How we work",
    body: "Fully remote, by email and WhatsApp, with progress you can see at every stage.",
  },
] as const;

const startingPrices = PRICING_TIERS.map((tier) => `${tier.name} from ${formatPair(tier.from)}`);

export const FAQS = [
  {
    q: "How much does a website cost?",
    a: `Our website packages start at ${formatPair(PRICING_TIERS[0].from)}: ${startingPrices.join(", ")}. These are starting prices rather than fixed quotations. E-commerce stores, SaaS platforms and custom applications are quoted after a short consultation, because the price follows the scope.`,
  },
  {
    q: "Do you work with clients in the US and UK?",
    a: "Yes. The US and UK are our main markets, and we also work with businesses in Canada, Australia and elsewhere. We are a remote agency, so we do not have offices in those countries. Everything from the first conversation to launch happens online.",
  },
  {
    q: "How do we work together across time zones?",
    a: "Scope, feedback and approvals are kept in writing, so progress does not depend on us being online at the same moment. You can reach us by email or WhatsApp throughout the project.",
  },
  {
    q: "How long does a project take?",
    a: "A Starter website typically takes 1–2 weeks and a Business website 2–4 weeks, assuming content and feedback arrive on time. Larger projects are scheduled during scoping, before you commit.",
  },
  {
    q: "What is not included in the starting price?",
    a: "Domain and hosting fees, third-party licences, copywriting, photography and ongoing maintenance are not included unless your quotation says so. We list exclusions in writing so there are no surprises.",
  },
  {
    q: "Do you handle SEO as well?",
    a: "Yes. Technical SEO, metadata, structured data and sitemaps are built into every website. We also offer SEO optimization for existing sites. No one can guarantee rankings, and we will not claim to.",
  },
  {
    q: "Will I be able to update the website myself?",
    a: "Yes, when content management is part of the scope. We can build an admin area so your team can update products, orders, pages and other content without a developer.",
  },
  {
    q: "What do you need from me to start?",
    a: "A short description of your business, what the project should achieve, any content or branding you already have, and your target timeline. We handle the planning from there.",
  },
] as const;
