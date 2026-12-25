import { Container, Section } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { CAPABILITIES } from "@/data/content";

export function Capabilities() {
  return (
    <Section spacing="sm" className="border-b border-line" aria-labelledby="capabilities-title">
      <Container>
        <h2 id="capabilities-title" className="sr-only">
          What you can expect from every build
        </h2>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((item) => (
            <li key={item.title}>
              <Icon name={item.icon} size={22} className="text-navy" />
              <h3 className="mt-3 text-[15px] font-bold tracking-[-0.01em] text-ink">{item.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink/70">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
