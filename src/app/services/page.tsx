import { Container, Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServiceList } from "@/components/services/ServiceList";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Web Design & Development Services",
  description:
    "Business website development, e-commerce, custom web applications, website redesign, SEO and maintenance for businesses in the US, UK and worldwide.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", path: "/services" }]}
        title="Web design and development services"
        intro="Six services that cover a website from first idea to long-term upkeep. Start with the problem that sounds most like yours."
      />
      <Section spacing="sm">
        <Container>
          <ServiceList headingLevel="h2" />
        </Container>
      </Section>
      <CtaBand
        source="services-page"
        title="Not sure which service fits?"
        body="Describe the problem in your own words. We will recommend an approach, even if it is smaller than you expected."
      />
    </>
  );
}
