import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Heading";
import { ABOUT_POINTS } from "@/data/content";

export function About() {
  return (
    <Section tone="mist" id="about" aria-labelledby="about-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading
            id="about-title"
            title="A small remote studio, set up to work internationally"
            intro="DSmart Web Studio designs and builds digital products for businesses, startups and entrepreneurs. We handle design, engineering, SEO and the systems that keep a product running after launch."
          />
          <dl className="self-end border-b border-ink/15">
            {ABOUT_POINTS.map((point) => (
              <div key={point.label} className="border-t border-ink/15 py-5">
                <dt className="font-display text-base font-bold text-ink">{point.label}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-ink/75">{point.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </Section>
  );
}
