"use client";

import { useCurrency } from "@/providers/CurrencyProvider";
import { CURRENCY_LIST } from "@/lib/currency/config";
import { cn } from "@/lib/utils";

/**
 * USD / GBP switch. Location only sets the starting point; this control is
 * the authority, and the choice is remembered on the device.
 */
export function CurrencySelector({
  tone = "light",
  className,
  id = "currency",
}: {
  tone?: "light" | "dark";
  className?: string;
  /** Unique per page: it names the radio group. */
  id?: string;
}) {
  const { currency, setCurrency } = useCurrency();
  const dark = tone === "dark";

  return (
    <fieldset className={cn("flex items-center gap-3", className)}>
      <legend className={cn("float-left text-[13px] font-medium", dark ? "text-white/70" : "text-ink/75")}>
        Currency
      </legend>
      <div className={cn("flex rounded-lg border p-1", dark ? "border-white/25" : "border-ink/20 bg-white")}>
        {CURRENCY_LIST.map((item) => {
          const checked = currency === item.code;
          return (
            <label
              key={item.code}
              className={cn(
                "relative cursor-pointer rounded-md px-3.5 py-2 text-[13.5px] font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold-600",
                checked
                  ? dark
                    ? "bg-white text-ink"
                    : "bg-navy text-white"
                  : dark
                    ? "text-white/75 hover:text-white"
                    : "text-ink/75 hover:text-navy",
              )}
            >
              <input
                type="radio"
                name={id}
                value={item.code}
                checked={checked}
                onChange={() => setCurrency(item.code)}
                aria-label={item.label}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              {item.symbol} {item.code}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
