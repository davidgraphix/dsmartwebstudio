import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Heading";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { ServiceList } from "@/components/services/ServiceList";

export function Services() {
  return (
    <Section tone="mist" id="services" aria-labelledby="services-title">
      <Container>
        <SectionHeading
          id="services-title"
          title="Services built around business problems"
          intro="Most clients come to us with a problem, not a specification. These are the ones we solve most often."
        />
        <div className="mt-12">
          <ServiceList />
        </div>
        <div className="flex flex-col gap-5 border-t border-ink/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[15px] leading-relaxed text-ink/75">
            We also take on mobile apps and standalone UI/UX design. If you are not sure what you
            need, describe the problem and we will recommend the right build.
          </p>
          <QuoteButton source="services-cta" size="lg" arrow className="shrink-0">
            Discuss Your Project
          </QuoteButton>
        </div>
      </Container>
    </Section>
  );
}
