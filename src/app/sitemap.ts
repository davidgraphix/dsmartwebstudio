import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { ORDERED_PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/services";

/**
 * `lastModified` is left out on purpose: the only date available is the build
 * date, and search engines ignore a sitemap whose dates are not real.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...SERVICES.map((service) => `/services/${service.slug}`),
    "/work",
    ...ORDERED_PROJECTS.filter((project) => project.caseStudy).map(
      (project) => `/work/${project.slug}`,
    ),
    "/contact",
    "/privacy",
    "/terms",
  ];

  return paths.map((path) => ({ url: `${SITE.url}${path}` }));
}
