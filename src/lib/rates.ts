import { cacheLife } from "next/cache";
import { PKR_PER_USD } from "./price";
import type { Rates } from "./currency";

/**
 * Exchange rates for the currency switcher, refreshed once a day.
 *
 * - Most currencies: European Central Bank reference rates via frankfurter.dev (free, no key).
 * - Gulf currencies: officially pegged to the US dollar, so their rates are fixed.
 * - PKR: the site's own rate (PKR_PER_USD in price.ts), so every rupee price on the site matches.
 * If the rate service is down, the last known rates below are used.
 */
const ECB_URL = "https://api.frankfurter.dev/v1/latest?base=USD";

const pegs: Record<string, number> = { AED: 3.6725, SAR: 3.75, QAR: 3.64, OMR: 0.3845, BHD: 0.376 };

const fallback: Rates = {
  date: "2026-12-08",
  perUsd: {
    AUD: 1.5202, BRL: 5.7637, CAD: 1.4262, CHF: 0.85543, CNY: 6.6735, CZK: 22.575, DKK: 6.8909, EUR: 0.922,
    GBP: 0.76978, HKD: 7.8314, HUF: 340.03, IDR: 18398, ILS: 3.2691, INR: 92.54, JPY: 160.66, KRW: 1318.96,
    MXN: 19.8958, MYR: 4.1425, NOK: 9.8612, NZD: 1.8506, PHP: 64.19, PLN: 4.1013, RON: 4.9329, SEK: 10.3554,
    SGD: 1.2934, THB: 33.86, TRY: 51.036, ZAR: 17.4229,
  },
};

function withFixed(r: Rates): Rates {
  return { date: r.date, perUsd: { ...r.perUsd, ...pegs, USD: 1, PKR: PKR_PER_USD } };
}

export async function getRates(): Promise<Rates> {
  "use cache";
  cacheLife("days");
  try {
    const res = await fetch(ECB_URL, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`rates ${res.status}`);
    const data = (await res.json()) as { date?: string; rates?: Record<string, number> };
    if (!data.rates || !data.date) throw new Error("bad rates");
    return withFixed({ date: data.date, perUsd: data.rates });
  } catch {
    return withFixed(fallback);
  }
}
