"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { currencyForCountry, localPrice, type PriceInfo, type Rates } from "@/lib/currency";

/**
 * Which currency the visitor sees.
 * 1. Their own choice from the header menu (saved in localStorage), else
 * 2. the currency of the country they are visiting from (from /api/geo), else
 * 3. Pakistani rupees.
 * The server always renders rupees; the browser switches after loading.
 */
const KEY = "specspy-currency";
const DEFAULT = "PKR";
const listeners = new Set<() => void>();
let detected: string | null = null;

function emit() {
  for (const l of listeners) l();
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}
function readChoice(): string {
  try {
    return localStorage.getItem(KEY) ?? detected ?? DEFAULT;
  } catch {
    return detected ?? DEFAULT;
  }
}

export function setCurrency(code: string) {
  try {
    localStorage.setItem(KEY, code);
  } catch {
    detected = code;
  }
  emit();
}

const RatesContext = createContext<Rates | null>(null);

export function CurrencyProvider({ rates, children }: { rates: Rates; children: ReactNode }) {
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    if (saved || detected) return;
    fetch("/api/geo")
      .then((r) => r.json() as Promise<{ country?: string }>)
      .then(({ country }) => {
        detected = currencyForCountry(country);
        emit();
      })
      .catch(() => {});
  }, []);
  return <RatesContext.Provider value={rates}>{children}</RatesContext.Provider>;
}

export function useRates(): Rates {
  const rates = useContext(RatesContext);
  if (!rates) throw new Error("useRates must be used inside <CurrencyProvider>");
  return rates;
}

/** The visitor's currency code (always "PKR" during server rendering). */
export function useCurrency(): string {
  const rates = useRates();
  const code = useSyncExternalStore(subscribe, readChoice, () => DEFAULT);
  return rates.perUsd[code] ? code : DEFAULT;
}

/** A device's price in the visitor's currency, or null if no price is known. */
export function useLocalPrice(info: PriceInfo) {
  const rates = useRates();
  const code = useCurrency();
  return localPrice(info, code, rates);
}
