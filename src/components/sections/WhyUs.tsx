import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Heading";
import { DIFFERENTIATORS } from "@/data/content";

export function WhyUs() {
  return (
    <Section tone="dark" id="why" aria-labelledby="why-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
          <SectionHeading
            id="why-title"
            tone="light"
            title="Why businesses work with us"
            intro="Hiring an agency you will not meet in person takes trust. This is how we earn it."
          />
          <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {DIFFERENTIATORS.map((item) => (
              <div key={item.title} className="border-t border-white/20 pt-5">
                <dt className="font-display text-lg font-bold tracking-[-0.02em] text-white">
                  {item.title}
                </dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-white/75">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
