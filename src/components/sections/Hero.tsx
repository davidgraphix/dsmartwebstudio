import { Container } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { HeroShowcase } from "@/components/visuals/HeroShowcase";

/**
 * Rendered on the server with no entrance animation, so the headline and the
 * lead image paint immediately.
 */
export function Hero() {
  return (
    <section className="overflow-hidden bg-ink pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pb-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-20">
          <div>
            <h1 className="display-1 text-white">
              We Build Digital Experiences That{" "}
              <span className="text-gold">Move Businesses Forward.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              From high-converting business websites to powerful e-commerce platforms and custom web
              applications, we help ambitious businesses turn ideas into impactful digital
              experiences.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <QuoteButton source="hero" variant="gold" size="lg" arrow>
                Start a Project
              </QuoteButton>
              <ButtonLink href="/work" variant="outline-light" size="lg">
                Explore Our Work
              </ButtonLink>
            </div>
            <p className="mt-8 text-[14px] leading-relaxed text-white/65">
              A remote web design and development agency, working with businesses in the US, the UK
              and internationally.
            </p>
          </div>

          <HeroShowcase />
        </div>
      </Container>
    </section>
  );
}
