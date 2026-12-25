import { Container, Section } from "@/components/ui/Section";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { ButtonLink } from "@/components/ui/Button";
import { SITE } from "@/data/site";

/** Closing call to action for inner pages. */
export function CtaBand({
  source,
  service,
  title = "Have a project in mind?",
  body = "Tell us what you need and roughly when. We will reply with questions, a recommendation and a clear quotation.",
}: {
  source: string;
  service?: string;
  title?: string;
  body?: string;
}) {
  return (
    <Section tone="navy" spacing="sm">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="display-3 text-white">{title}</h2>
          <p className="mt-3 text-base leading-relaxed text-white/80">{body}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <QuoteButton source={source} service={service} variant="gold" size="lg" arrow>
            Start a Project
          </QuoteButton>
          <ButtonLink href={`mailto:${SITE.email}`} variant="outline-light" size="lg" icon="mail">
            Email us
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
