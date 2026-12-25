"use client";

import { useEffect } from "react";
import { Container, Section } from "@/components/ui/Section";
import { Button, ButtonLink } from "@/components/ui/Button";
import { SITE } from "@/data/site";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section tone="dark" spacing="none" className="flex min-h-[80vh] items-center pt-32 pb-24">
      <Container>
        <h1 className="display-2 text-white">Something went wrong</h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
          This page did not load properly. Try again, or email us at {SITE.email} if it keeps
          happening.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button variant="gold" size="lg" onClick={() => retry()}>
            Try again
          </Button>
          <ButtonLink href="/" variant="outline-light" size="lg">
            Back to homepage
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
