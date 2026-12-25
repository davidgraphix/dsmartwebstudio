import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Heading";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { FEATURED_PROJECTS, PROJECTS } from "@/data/projects";

/** Featured work on the home page. The full, filterable portfolio is at /work. */
export function Projects() {
  return (
    <Section id="work" aria-labelledby="work-title" spacing="lg">
      <Container>
        <SectionHeading
          id="work-title"
          title="Selected projects"
          intro="Real websites and platforms we designed and built. Each preview is a screen recording of the project, not a mockup."
          action={
            <ButtonLink href="/work" variant="outline" arrow>
              View all {PROJECTS.length} projects
            </ButtonLink>
          }
        />
        <div className="mt-14 space-y-20 sm:mt-16 sm:space-y-24 lg:space-y-28">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectShowcase key={project.slug} project={project} index={index} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
