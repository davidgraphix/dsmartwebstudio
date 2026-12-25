import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { SERVICES } from "@/data/services";

/** The six services, each led by the business problem it solves. */
export function ServiceList({ headingLevel: Heading = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-x-14 md:grid-cols-2 xl:gap-x-20">
      {SERVICES.map((service) => (
        <li key={service.slug} className="border-t border-ink/15">
          <Link
            href={`/services/${service.slug}`}
            className="group flex h-full gap-5 py-8 sm:gap-6 sm:py-9"
          >
            <Icon name={service.icon} size={26} className="mt-1 shrink-0 text-navy" />
            <span className="flex flex-col">
              <Heading className="text-xl font-bold tracking-[-0.02em] text-ink transition-colors group-hover:text-navy sm:text-[1.375rem]">
                {service.title}
              </Heading>
              <span className="mt-2 text-[15px] leading-relaxed font-medium text-ink/85">
                {service.summary}
              </span>
              <span className="mt-2 text-[15px] leading-relaxed text-ink/70">
                {service.problem}
              </span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[14px] font-semibold text-navy">
                How we approach it
                <Icon
                  name="arrow-right"
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
