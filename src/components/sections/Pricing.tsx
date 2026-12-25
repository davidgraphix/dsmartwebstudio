"use client";

import { useEffect, useRef } from "react";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { CurrencySelector } from "@/components/pricing/CurrencySelector";
import { PRICING_EXCLUDED, PRICING_INCLUDED, PRICING_TIERS } from "@/data/pricing";
import { formatAmount } from "@/lib/currency/format";
import { useCurrency } from "@/providers/CurrencyProvider";
import { useQuote } from "@/providers/QuoteProvider";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export function Pricing() {
  const { currency } = useCurrency();
  const other = currency === "USD" ? "GBP" : "USD";
  const { openQuote } = useQuote();
  const seen = useRef(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Fires once when the pricing section actually enters the viewport.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !seen.current) {
          seen.current = true;
          track("pricing_viewed", { currency });
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [currency]);

  return (
    <Section id="pricing" aria-labelledby="pricing-title">
      <Container>
        <div ref={sectionRef}>
          <SectionHeading
            id="pricing-title"
            title="Clear starting prices"
            intro="These are starting points, not fixed quotations. Your final price depends on scope and is confirmed in writing before work begins."
            action={<CurrencySelector id="pricing-currency" />}
          />
        </div>

        <ul className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <li
              key={tier.id}
              className={cn(
                "flex flex-col rounded-xl border p-6 sm:p-8",
                tier.featured ? "border-navy ring-1 ring-navy" : "border-ink/15",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold tracking-[-0.02em] text-ink">{tier.name}</h3>
                {tier.featured ? (
                  <span className="rounded-md bg-gold px-2.5 py-1 text-[12px] font-bold text-ink">
                    Recommended
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/75 lg:min-h-12">
                {tier.description}
              </p>

              <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                <span className="text-[14px] text-ink/75">From</span>
                <span className="font-display text-4xl font-bold tracking-[-0.03em] text-ink tabular-nums">
                  {formatAmount(tier.from[currency], currency)}
                </span>
                <span className="text-base text-ink/70 tabular-nums">
                  / {formatAmount(tier.from[other], other)}
                </span>
              </p>
              <p className="mt-2 text-[14px] text-ink/70">{tier.timeline}</p>

              <ul className="mt-6 mb-8 space-y-2.5 border-t border-line pt-6">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[15px] text-ink/80">
                    <Icon name="check" size={16} className="mt-1 shrink-0 text-navy" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={tier.featured ? "primary" : "outline"}
                size="lg"
                fullWidth
                className="mt-auto"
                onClick={() => openQuote({ service: tier.quoteService, source: `pricing-${tier.id}` })}
              >
                {tier.ctaLabel}
              </Button>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-col gap-6 rounded-xl bg-navy p-6 text-white sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold tracking-[-0.02em]">Custom projects</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-white/80">
              E-commerce stores, SaaS platforms and custom web applications are quoted after a
              consultation, once we understand what the system has to do.
            </p>
          </div>
          <Button
            variant="gold"
            size="lg"
            arrow
            className="shrink-0"
            onClick={() => openQuote({ source: "pricing-custom" })}
          >
            Request a Custom Quote
          </Button>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
          <ScopeList title="Included in every project" icon="check" items={PRICING_INCLUDED} />
          <ScopeList
            title="Not included unless your quotation says so"
            icon="minus"
            items={PRICING_EXCLUDED}
          />
        </div>
      </Container>
    </Section>
  );
}

function ScopeList({
  title,
  icon,
  items,
}: {
  title: string;
  icon: "check" | "minus";
  items: string[];
}) {
  return (
    <div>
      <h3 className="text-base font-bold tracking-[-0.01em] text-ink">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-[15px] text-ink/75">
            <Icon name={icon} size={16} className="mt-1 shrink-0 text-ink/60" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
