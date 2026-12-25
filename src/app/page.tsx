import { Hero } from "@/components/sections/Hero";
import { Capabilities } from "@/components/sections/Capabilities";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Process } from "@/components/sections/Process";
import { WhyUs } from "@/components/sections/WhyUs";
import { Pricing } from "@/components/sections/Pricing";
import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, jsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/data/site";

export const metadata = pageMetadata({
  title: `Web Design & Development Agency for US & UK Businesses | ${SITE.shortName}`,
  description:
    "Remote web design and development agency for businesses in the US, UK and worldwide. Professional websites, e-commerce and custom web applications from $750 / £600.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd(faqSchema())} />
      <Hero />
      <Capabilities />
      <Services />
      <Projects />
      <Process />
      <WhyUs />
      <Pricing />
      <About />
      <Faq />
      <FinalCta />
    </>
  );
}
