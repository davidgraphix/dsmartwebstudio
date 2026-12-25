# DSmart Web Studio

Marketing site and enquiry system for DSmart Web Studio, a remote web design and
development agency serving businesses in the US, UK and internationally.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4** and
**Framer Motion**. Quote submissions are delivered by **Nodemailer**, with a
WhatsApp Cloud API seam ready to switch on.

---

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in SMTP credentials
npm run dev                  # http://localhost:3000
```

```bash
npm run build   # production build
npm start       # serve the production build
npm run lint    # eslint
npx tsc --noEmit # typecheck
```

---

## Project structure

```
src/
├── app/
│   ├── page.tsx                 Home
│   ├── services/                Service index + /services/[slug]
│   ├── work/                    Portfolio index + /work/[slug] case studies
│   ├── contact/                 Full-page enquiry form
│   ├── privacy/  terms/         Legal pages
│   ├── api/
│   │   ├── quote/               Enquiry endpoint (validation, rate limit, email)
│   │   └── geo/                 Country detection from edge headers
│   ├── sitemap.ts  robots.ts  manifest.ts  opengraph-image.tsx  error.tsx
│   └── globals.css              Design tokens and utilities
│
├── components/
│   ├── layout/     Navbar, MobileMenu, Footer, PageHeader, ContactDetails, ...
│   ├── sections/   Hero, Capabilities, Services, Projects, Process, WhyUs,
│   │               Pricing, About, Faq, FinalCta, CtaBand
│   ├── services/   ServiceList, BeforeAfter, BusinessSystems, SeoFoundations
│   ├── projects/   ProjectShowcase, ProjectGallery, DeviceShowcase, ...
│   ├── pricing/    CurrencySelector
│   ├── quote/      QuoteModal, QuoteForm, Field
│   ├── visuals/    HeroShowcase, Frames, Charts, DashboardPreview, ...
│   └── ui/         Button, Section, Heading, Icon, Modal, Skeleton, Badge
│
├── data/           site.ts · services.ts · pricing.ts · projects.ts · content.ts
├── lib/            currency/ · email/ · whatsapp/ · seo · validation · enquiry-fields
└── providers/      CurrencyProvider, QuoteProvider
```

**All copy, pricing, services and contact details live in `src/data/`.** Section
headings are the only copy written directly in components.

---

## Adding a project

Add one object to `src/data/projects.ts`. The `/work` index, case-study route,
sitemap and structured data pick it up automatically. Set `featured: true` to
show it on the home page as well.

Only publish what can be verified: leave `results` empty unless the numbers are
real, and never invent clients, metrics or testimonials.

---

## Pricing and currency

Each package in `src/data/pricing.ts` has its own **USD** and **GBP** starting
price. The two are set by hand. There is no conversion and no exchange rate.

- Both prices are always visible. The selector only decides which one leads.
- UK visitors see pounds first and everyone else sees dollars first, based on
  edge headers (`/api/geo`) and then the browser locale. A manual choice is
  remembered on the device.
- Budget ranges in the enquiry form follow the same rule.

---

## Enquiry flow and email

Six short steps: service, contact details, project description, budget, timeline
and review. The same form opens as a dialog from any "Start a Project" button
and sits inline on `/contact`.

`POST /api/quote`:

1. Rate limits by IP (5 requests per 10 minutes).
2. Silently absorbs honeypot submissions.
3. Re-validates every field server-side with Zod.
4. Sanitizes input, then sends an HTML + plain-text email via Nodemailer.
5. Returns a clear failure with email and WhatsApp fallbacks if mail cannot be
   sent, and logs the enquiry so a lead is never silently lost.

Required environment variables: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`,
`SMTP_PASSWORD`, `MAIL_TO`. They are read on the server only.

---

## WhatsApp

Click-to-chat is available throughout (contact page, sticky mobile bar, footer, quote success
state, error fallback) with pre-filled messages.

Automatic notifications to the business are **not faked with a wa.me link**.
`src/lib/whatsapp/notify.ts` implements the Meta WhatsApp Cloud API behind a
service abstraction. Set `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_ACCESS_TOKEN` and
`WHATSAPP_NOTIFY_TO` and the quote endpoint starts sending real notifications —
no application changes needed.

---

## Analytics

`src/lib/analytics.ts` pushes to `window.dataLayer` and forwards to `gtag`.
Setting `NEXT_PUBLIC_GA_ID` loads GA4 and events start flowing:

`quote_started` · `quote_step_completed` · `quote_submitted` ·
`whatsapp_clicked` · `project_viewed` · `contact_submitted` · `pricing_viewed` ·
`currency_changed`

---

## SEO

- `pageMetadata()` in `src/lib/seo.ts` builds titles, canonical URLs, Open Graph and Twitter cards.
- Generated `sitemap.xml`, `robots.txt` and web manifest.
- JSON-LD: `Organization` / `ProfessionalService`, `WebSite`, `FAQPage`,
  `Service` per service page, `BreadcrumbList`, and `CreativeWork` per case study.
- Dynamic Open Graph image at `/opengraph-image`.
- One `<h1>` per page and semantic sectioning throughout.
- Set `GOOGLE_SITE_VERIFICATION` to add the Search Console meta tag.

---

## Accessibility

- Skip link as the first tab stop; visible focus rings site-wide.
- Focus-trapped, Escape-dismissible dialogs that restore focus on close.
- Labelled form controls with `aria-invalid`, `aria-describedby` and `role="alert"`
  error messaging.
- `prefers-reduced-motion` is honoured: animations resolve instantly to their
  final visible state rather than being skipped mid-animation.

---

## Deployment

Deploy anywhere that runs Next.js. On Vercel, country detection works out of the
box via `x-vercel-ip-country`; behind Cloudflare it uses `cf-ipcountry`.

Set `NEXT_PUBLIC_SITE_URL` to the production domain so canonical URLs, the
sitemap and share cards resolve correctly. It defaults to
`https://www.dsmartwebstudio.xyz`; an existing value in the hosting dashboard
overrides that default.
