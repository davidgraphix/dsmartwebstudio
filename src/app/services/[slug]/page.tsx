import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { Container, Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { BeforeAfter } from "@/components/services/BeforeAfter";
import { BusinessSystems } from "@/components/services/BusinessSystems";
import { SeoFoundations } from "@/components/services/SeoFoundations";
import { JsonLd } from "@/components/JsonLd";
import { jsonLd, pageMetadata, serviceSchema } from "@/lib/seo";
import { SERVICES, getService } from "@/data/services";
import { getProject, type Project } from "@/data/projects";

type PageProps = { params: Promise<{ slug: string }> };

/** Services are known at build time, so anything else is a genuine 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };

  return pageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

/** Extra section for services that have more to show than the shared layout. */
const FEATURE_SECTION: Record<string, ComponentType> = {
  "website-redesign": BeforeAfter,
  "custom-web-application-development": BusinessSystems,
  "seo-optimization": SeoFoundations,
};

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Feature = FEATURE_SECTION[service.slug];
  const projects = service.relatedProjects
    .map(getProject)
    .filter((project): project is Project => project !== undefined);
  const others = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd data={jsonLd(serviceSchema(service))} />
      <PageHeader
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
        meta={service.title}
        title={service.headline}
        intro={service.summary}
      >
        <QuoteButton
          source={`service-${service.slug}`}
          service={service.quoteService}
          variant="gold"
          size="lg"
          arrow
        >
          Start a Project
        </QuoteButton>
      </PageHeader>

      <Section>
        <Container>
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="display-3 text-ink">The problem</h2>
              <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">{service.problem}</p>
            </div>
            <div>
              <h2 className="display-3 text-ink">How we approach it</h2>
              <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">{service.approach}</p>
            </div>
          </div>

          <div className="mt-16 grid gap-12 sm:mt-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-20">
            <div>
              <h2 className="display-3 text-ink">What you get</h2>
              <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <div key={item.title} className="border-t border-ink/15 pt-5">
                    <dt className="font-display text-lg font-bold tracking-[-0.02em] text-ink">
                      {item.title}
                    </dt>
                    <dd className="mt-2 text-[15px] leading-relaxed text-ink/75">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <aside className="self-start rounded-xl bg-mist p-6 sm:p-8">
              <h2 className="text-lg font-bold text-ink">A good fit for</h2>
              <ul className="mt-4 space-y-3">
                {service.goodFit.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink/80">
                    <Icon name="check" size={16} className="mt-1 shrink-0 text-navy" />
                    {item}
                  </li>
                ))}
              </ul>
              <h2 className="mt-8 text-lg font-bold text-ink">Pricing</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{service.pricingNote}</p>
              <Link
                href="/#pricing"
                className="mt-3 inline-block py-1 text-[15px] font-semibold text-navy underline underline-offset-4"
              >
                See starting prices
              </Link>
            </aside>
          </div>
        </Container>
      </Section>

      {Feature ? <Feature /> : null}

      {projects.length > 0 ? (
        <Section>
          <Container>
            <h2 className="display-3 text-ink">Related work</h2>
            <ul className="mt-8 grid gap-8 md:grid-cols-2">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link href={`/work/${project.slug}`} className="group block">
                    <Image
                      src={project.media.desktop.poster!}
                      alt={`${project.name} website`}
                      width={project.media.desktop.width}
                      height={project.media.desktop.height}
                      sizes="(min-width: 768px) 46vw, 92vw"
                      className="h-auto w-full rounded-xl border border-line"
                    />
                    <h3 className="mt-4 text-lg font-bold text-ink group-hover:text-navy">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-[15px] text-ink/75">{project.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <Section tone="mist" spacing="sm">
        <Container>
          <h2 className="text-lg font-bold text-ink">Other services</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/services/${item.slug}`}
                  className="inline-block py-1.5 text-[15px] font-medium text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand source={`service-${service.slug}-footer`} service={service.quoteService} />
    </>
  );
}
