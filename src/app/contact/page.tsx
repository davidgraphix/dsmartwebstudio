import { Container, Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactDetails } from "@/components/layout/ContactDetails";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us & Start a Project",
  description:
    "Tell us about your website, e-commerce store or web application. We work remotely with businesses in the US, UK and worldwide, and reply by email with next steps.",
  path: "/contact",
});

const NEXT_STEPS = [
  "We read your enquiry and reply by email, usually with a few questions.",
  "We agree the scope with you and send a written quotation in USD or GBP.",
  "Work starts once you have approved the scope, price and timeline.",
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Contact", path: "/contact" }]}
        title="Start a project"
        intro="Answer a few short questions and we will come back to you with next steps. There is no obligation, and rough answers are fine."
      />
      <Section tone="mist" spacing="sm">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-12">
            <div className="overflow-hidden rounded-xl border border-ink/15 bg-white">
              <QuoteForm />
            </div>
            <div className="space-y-8">
              <div>
                <h2 className="text-lg font-bold text-ink">What happens next</h2>
                <ol className="mt-4 space-y-4">
                  {NEXT_STEPS.map((step, index) => (
                    <li key={step} className="flex gap-3 text-[15px] leading-relaxed text-ink/80">
                      <span className="font-bold text-navy" aria-hidden="true">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-xl bg-navy p-6 sm:p-8">
                <ContactDetails />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
