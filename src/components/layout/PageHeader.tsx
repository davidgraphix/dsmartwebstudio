import Link from "next/link";
import type { ReactNode } from "react";
import { Container, Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, jsonLd, type Crumb } from "@/lib/seo";

/**
 * Top of every inner page. The visible breadcrumb and its structured data are
 * built from the same list, so the two can never disagree.
 */
export function PageHeader({
  crumbs,
  title,
  intro,
  meta,
  children,
}: {
  /** Trail after "Home". The last entry is the current page. */
  crumbs: Crumb[];
  title: ReactNode;
  intro?: ReactNode;
  /** Small line above the title. */
  meta?: ReactNode;
  children?: ReactNode;
}) {
  const trail: Crumb[] = [{ name: "Home", path: "/" }, ...crumbs];

  return (
    <Section tone="dark" spacing="none" className="pt-28 pb-14 sm:pt-36 sm:pb-20">
      <JsonLd data={jsonLd(breadcrumbSchema(trail))} />
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-white/60">
            {trail.map((crumb, index) =>
              index === trail.length - 1 ? (
                <li key={crumb.path} aria-current="page" className="text-white/85">
                  {crumb.name}
                </li>
              ) : (
                <li key={crumb.path} className="flex items-center gap-2">
                  <Link href={crumb.path} className="transition-colors hover:text-gold">
                    {crumb.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </li>
              ),
            )}
          </ol>
        </nav>
        {meta ? <div className="mb-4 text-[14px] text-white/70">{meta}</div> : null}
        <h1 className="display-2 max-w-3xl text-white">{title}</h1>
        {intro ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{intro}</p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </Section>
  );
}
