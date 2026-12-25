import type { ReactNode } from "react";
import { Container, Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/layout/PageHeader";

/** Shared shell for the privacy and terms pages. */
export function LegalPage({
  title,
  path,
  updated,
  intro,
  children,
}: {
  title: string;
  path: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeader
        crumbs={[{ name: title, path }]}
        title={title}
        intro={intro}
        meta={`Last updated: ${updated}`}
      />

      <Section tone="light" spacing="md">
        <Container>
          <div className="max-w-3xl space-y-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:text-[15px] [&_li]:leading-relaxed [&_li]:text-ink/80 [&_p]:mt-4 [&_p]:text-[15px] [&_p]:leading-relaxed [&_p]:text-ink/80 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
            {children}
          </div>
        </Container>
      </Section>
    </>
  );
}
