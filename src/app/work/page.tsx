import { Container, Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Work: Website & E-commerce Projects",
  description:
    "Website design and development projects by DSmart Web Studio: e-commerce stores, business websites, research platforms and creative portfolios, shown as screen recordings.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Work", path: "/work" }]}
        title="Our work"
        intro="Websites and platforms we designed and built, from e-commerce catalogues to research publications. Every preview is a screen recording of the project, not a mockup."
      />
      <Section>
        <Container>
          <ProjectGallery />
        </Container>
      </Section>
      <CtaBand source="work-page-cta" title="Your project could be next" />
    </>
  );
}
