import Link from "next/link";
import { Container, Section } from "@/components/ui/Section";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { ContactDetails } from "@/components/layout/ContactDetails";

export function FinalCta() {
  return (
    <Section tone="navy" id="contact" aria-labelledby="contact-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-20">
          <div>
            <h2 id="contact-title" className="display-2 text-white">
              Tell us what you want to build
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
              Share the goal, a rough budget and your timeline. We will reply by email with next
              steps, wherever you are based.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <QuoteButton source="final-cta" variant="gold" size="lg" arrow>
                Start a Project
              </QuoteButton>
              <Link
                href="/contact"
                className="py-2 text-[15px] font-semibold text-white underline decoration-white/40 underline-offset-4 hover:text-gold"
              >
                Other ways to reach us
              </Link>
            </div>
          </div>
          <ContactDetails />
        </div>
      </Container>
    </Section>
  );
}
