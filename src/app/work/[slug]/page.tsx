import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/ui/Reveal";
import { CaseStudyPreview } from "@/components/projects/CaseStudyPreview";
import { JsonLd } from "@/components/JsonLd";
import { creativeWorkSchema, jsonLd, pageMetadata } from "@/lib/seo";
import { ORDERED_PROJECTS, getProject } from "@/data/projects";

type PageProps = { params: Promise<{ slug: string }> };

/** Projects are known at build time, so anything else is a genuine 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return ORDERED_PROJECTS.filter((project) => project.caseStudy).map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return pageMetadata({
    title: `${project.name} Website Case Study`,
    description: project.summary,
    path: `/work/${project.slug}`,
    type: "article",
  });
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const sections = [
    { title: "Overview", body: project.description },
    { title: "The challenge", body: project.challenge },
    { title: "Our solution", body: project.solution },
    { title: "Design direction", body: project.designNotes },
    { title: "Responsive experience", body: project.responsiveNotes },
  ].filter((section): section is { title: string; body: string } => Boolean(section.body));

  // The next two projects in portfolio order, wrapping round at the end.
  const studies = ORDERED_PROJECTS.filter((item) => item.caseStudy);
  const position = studies.findIndex((item) => item.slug === project.slug);
  const others = [1, 2].map((offset) => studies[(position + offset) % studies.length]);

  return (
    <>
      <JsonLd data={jsonLd(creativeWorkSchema(project))} />
      <PageHeader
        crumbs={[
          { name: "Work", path: "/work" },
          { name: project.name, path: `/work/${project.slug}` },
        ]}
        meta={project.discipline}
        title={project.name}
        intro={project.summary}
      >
        {project.liveUrl ? (
          <ButtonLink href={project.liveUrl} external variant="gold" size="lg" icon="globe">
            Visit live website
          </ButtonLink>
        ) : null}
      </PageHeader>

      {/* Preview */}
      <Section tone="light" spacing="sm">
        <Container>
          <CaseStudyPreview project={project} />
        </Container>
      </Section>

      {/* Body */}
      <Section tone="light" spacing="md">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-20">
            <div className="space-y-12">
              {sections.map((section) => (
                <Reveal key={section.title}>
                  <h2 className="text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                    {section.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed whitespace-pre-line text-ink/80">
                    {section.body}
                  </p>
                </Reveal>
              ))}

              {project.features.length > 0 ? (
                <Reveal>
                  <h2 className="text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                    Key features
                  </h2>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5"
                      >
                        <Icon name="check" size={14} className="mt-0.5 shrink-0 text-navy" />
                        <span className="text-[15px] text-ink/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}

              {project.results && project.results.length > 0 ? (
                <Reveal>
                  <h2 className="text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                    Results
                  </h2>
                  <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                    {project.results.map((result) => (
                      <div key={result.label} className="rounded-xl bg-navy p-5 text-white">
                        <dt className="text-[11px] font-bold tracking-[0.12em] text-white/45 uppercase">
                          {result.label}
                        </dt>
                        <dd className="mt-2 font-display text-2xl font-extrabold text-gold">
                          {result.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              ) : null}

            </div>

            {/* Meta rail */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-line bg-mist p-6 sm:p-7">
                <dl className="space-y-5">
                  <div>
                    <dt className="text-[13px] text-ink/70">
                      Project
                    </dt>
                    <dd className="mt-1.5 text-[15px] font-medium text-ink">{project.name}</dd>
                  </div>
                  {project.client ? (
                    <div>
                      <dt className="text-[13px] text-ink/70">
                        Client
                      </dt>
                      <dd className="mt-1.5 text-[15px] font-medium text-ink">{project.client}</dd>
                    </div>
                  ) : null}
                  {project.industry ? (
                    <div>
                      <dt className="text-[13px] text-ink/70">
                        Industry
                      </dt>
                      <dd className="mt-1.5 text-[15px] font-medium text-ink">{project.industry}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="text-[13px] text-ink/70">
                      Category
                    </dt>
                    <dd className="mt-1.5 text-[15px] font-medium text-ink">{project.discipline}</dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-ink/70">Services delivered</dt>
                    <dd className="mt-1.5 text-[15px] font-medium text-ink">
                      <ul className="space-y-1">
                        {project.services.map((service) => (
                          <li key={service}>{service}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                  {project.technologies.length > 0 ? (
                    <div>
                      <dt className="text-[13px] text-ink/70">
                        Technology
                      </dt>
                      <dd className="mt-2.5 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <Tag key={tech}>{tech}</Tag>
                        ))}
                      </dd>
                    </div>
                  ) : null}
                  {project.liveUrl ? (
                    <div>
                      <dt className="text-[13px] text-ink/70">
                        Live website
                      </dt>
                      <dd className="mt-1.5">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[14px] font-semibold break-all text-navy hover:text-navy-600"
                        >
                          {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                          <Icon name="arrow-up-right" size={14} className="shrink-0" />
                        </a>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {/* Related */}
      {others.length > 0 ? (
        <Section tone="mist" spacing="sm">
          <Container>
            <h2 className="display-3 text-ink">
              More work
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {others.map((item) => (
                <Link
                  key={item.slug}
                  href={`/work/${item.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-white p-6 transition-colors hover:border-navy"
                >
                  <span>
                    <span className="block text-[13px] text-ink/70">
                      {item.discipline}
                    </span>
                    <span className="mt-2 block font-display text-xl font-extrabold text-ink">
                      {item.name}
                    </span>
                  </span>
                  <Icon
                    name="arrow-right"
                    size={20}
                    className="shrink-0 text-ink/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-navy"
                  />
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      <CtaBand
        source={`case-study-${project.slug}`}
        title="Planning something similar?"
        body="Tell us what you are building. We will scope it, price it and get it live."
      />
    </>
  );
}
