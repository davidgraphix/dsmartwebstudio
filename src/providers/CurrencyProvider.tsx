"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CURRENCIES,
  DEFAULT_CURRENCY,
  currencyForCountry,
  type CurrencyCode,
} from "@/lib/currency/config";
import { track } from "@/lib/analytics";

const STORAGE_KEY = "dsws.currency";

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode, source?: "manual" | "auto") => void;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

function isCurrencyCode(value: string | null | undefined): value is CurrencyCode {
  return Boolean(value && value in CURRENCIES);
}

/** Last-resort guess from the browser locale when no geo header is present. */
function currencyFromLocale(): CurrencyCode {
  const region = (navigator.language || "").split("-")[1];
  return region ? currencyForCountry(region) : DEFAULT_CURRENCY;
}

/**
 * Decides which currency is shown first. Both published prices are always
 * visible, so a wrong guess never hides anything from the visitor.
 */
export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(DEFAULT_CURRENCY);

  // A stored choice wins, then the country header, then the browser locale.
  // Runs off the effect body so state settles in a callback, not synchronously.
  useEffect(() => {
    let cancelled = false;

    const resolve = async () => {
      let stored: string | null = null;
      try {
        stored = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        /* storage can be unavailable in private mode */
      }
      if (isCurrencyCode(stored)) {
        if (!cancelled) setCurrencyState(stored);
        return;
      }

      let detected: CurrencyCode | null = null;
      try {
        const response = await fetch("/api/geo", { cache: "no-store" });
        const data = (await response.json()) as { currency: string | null };
        if (isCurrencyCode(data.currency)) detected = data.currency;
      } catch {
        /* fall through to the locale */
      }
      if (!cancelled) setCurrencyState(detected ?? currencyFromLocale());
    };

    const handle = window.setTimeout(() => void resolve(), 0);

    return () => {
      cancelled = true;
      window.clearTimeout(handle);
    };
  }, []);

  const setCurrency = useCallback((code: CurrencyCode, source: "manual" | "auto" = "manual") => {
    setCurrencyState(code);
    if (source === "manual") {
      try {
        window.localStorage.setItem(STORAGE_KEY, code);
      } catch {
        /* storage can be unavailable in private mode */
      }
      track("currency_changed", { currency: code });
    }
  }, []);

  const value = useMemo<CurrencyContextValue>(
    () => ({ currency, setCurrency }),
    [currency, setCurrency],
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyContextValue {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency must be used within <CurrencyProvider>");
  return context;
}
