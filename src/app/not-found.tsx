import Link from "next/link";
import type { Metadata } from "next";
import { Container, Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Section tone="dark" spacing="none" className="flex min-h-[80vh] items-center pt-32 pb-24">
      <Container>
        <h1 className="display-2 text-white">We could not find that page</h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
          The link may be out of date. Head back to the homepage, or take a look at our work.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" variant="gold" size="lg" arrow>
            Back to homepage
          </ButtonLink>
          <ButtonLink href="/work" variant="outline-light" size="lg">
            Explore our work
          </ButtonLink>
        </div>
        <p className="mt-8 text-[15px] text-white/75">
          Looking for something specific?{" "}
          <Link href="/contact" className="text-gold underline underline-offset-4">
            Contact us
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}
