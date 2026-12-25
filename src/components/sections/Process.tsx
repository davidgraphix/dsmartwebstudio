import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Heading";
import { PROCESS_STEPS } from "@/data/content";

export function Process() {
  return (
    <Section tone="mist" id="process" aria-labelledby="process-title">
      <Container>
        <SectionHeading
          id="process-title"
          title="Our process, from first message to launch"
          intro="Five stages, each with something you can see and approve. You always know where the project stands and what comes next."
        />
        <ol className="mt-12 border-b border-ink/15">
          {PROCESS_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="grid gap-x-8 gap-y-2 border-t border-ink/15 py-6 sm:py-7 lg:grid-cols-[3rem_minmax(0,0.8fr)_minmax(0,1.6fr)_minmax(0,1fr)] lg:items-baseline"
            >
              <span className="font-display text-lg font-bold text-navy" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="text-xl font-bold tracking-[-0.02em] text-ink">{step.title}</h3>
              <p className="max-w-xl text-[15px] leading-relaxed text-ink/75">{step.body}</p>
              <p className="text-[14px] leading-relaxed text-ink/75">
                <span className="font-semibold text-ink">You get: </span>
                {step.outcome}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
