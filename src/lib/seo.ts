import type { Metadata } from "next";
import { SITE, SOCIAL_LINKS, WHATSAPP_NUMBERS } from "@/data/site";
import { SERVICES, type Service } from "@/data/services";
import { FAQS } from "@/data/content";
import { PRICING_TIERS } from "@/data/pricing";
import { formatPair } from "@/lib/currency/format";

/**
 * Complete metadata for one page. Next replaces `openGraph` and `twitter`
 * wholesale when a page sets either, so every page goes through here rather
 * than inheriting the home page's title, URL or image.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
}: {
  title: string;
  description: string;
  /** Site-relative path, used for the canonical and Open Graph URLs. */
  path: string;
  /** Skips the "| DSmart Web Studio" suffix. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${SITE.name}: ${SITE.tagline}`,
  };

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title: socialTitle,
      description,
      url: path,
      siteName: SITE.name,
      locale: SITE.locale,
      alternateLocale: [...SITE.alternateLocale],
      images: [image],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}

/**
 * Structured data builders. Everything here describes the studio factually —
 * no aggregate ratings or review counts, because there are none to report.
 */

export function organizationSchema() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    email: SITE.email,
    description: SITE.description,
    slogan: SITE.tagline,
    logo: {
      "@type": "ImageObject",
      url: `${SITE.url}/icon.svg`,
    },
    image: `${SITE.url}/opengraph-image`,
    telephone: WHATSAPP_NUMBERS.map((number) => `+${number.e164}`),
    sameAs: SOCIAL_LINKS.map((social) => social.href),
    areaServed: SITE.areaServed.map(({ name }) => ({ "@type": "Country", name })),
    priceRange: `From ${formatPair(PRICING_TIERS[0].from)}`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.email,
      url: `${SITE.url}/contact`,
      availableLanguage: "English",
    },
    // The registered country only. The studio has no US or UK premises, and
    // must not claim any here.
    address: {
      "@type": "PostalAddress",
      addressCountry: "NG",
    },
    knowsAbout: [
      "Web design",
      "Website development",
      "E-commerce website development",
      "Custom web application development",
      "Website redesign",
      "Search engine optimization",
      "Website maintenance",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Web design and development services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@id": `${SITE.url}/services/${service.slug}#service` },
        name: service.title,
        url: `${SITE.url}/services/${service.slug}`,
      })),
    },
  };
}

export function serviceSchema(service: Service) {
  const url = `${SITE.url}/services/${service.slug}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    url,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: SITE.areaServed.map(({ name }) => ({ "@type": "Country", name })),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    inLanguage: "en",
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

export function faqSchema() {
  return {
    "@type": "FAQPage",
    "@id": `${SITE.url}/#faq`,
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

export function creativeWorkSchema(project: {
  name: string;
  slug: string;
  summary: string;
  liveUrl?: string;
  technologies: string[];
  category: string;
}) {
  return {
    "@type": "CreativeWork",
    "@id": `${SITE.url}/work/${project.slug}#project`,
    mainEntityOfPage: `${SITE.url}/work/${project.slug}`,
    name: project.name,
    description: project.summary,
    url: project.liveUrl,
    genre: project.category,
    keywords: project.technologies.join(", "),
    creator: { "@id": `${SITE.url}/#organization` },
  };
}

/** Wraps one or more schema nodes in a single @graph document. */
export function jsonLd(...nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
