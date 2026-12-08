import type { Device } from "@/data/types";

/**
 * Pakistan rupee prices.
 *
 * 1. Official Pakistan prices (from the brand's own Pakistan website) are used when known.
 * 2. Otherwise we show an approximate conversion of the US launch price.
 *    Real shop prices in Pakistan are usually higher because of PTA tax and import duties,
 *    so approximate prices are always labelled as such.
 *
 * Update PKR_PER_USD (and the date) every few weeks. Source: State Bank of Pakistan interbank rate.
 */
export const PKR_PER_USD = 277;
export const PKR_RATE_DATE = "2026-12-06";

/** Official Pakistan prices, checked on the brand's Pakistan store. */
export const officialPkPrices: Record<string, { amount: number; note: string; sourceUrl: string }> = {
  "samsung-galaxy-s26-ultra": {
    amount: 390999,
    note: "256GB, Samsung Pakistan",
    sourceUrl: "https://www.samsung.com/pk/smartphones/galaxy-s26-ultra/buy/",
  },
  "samsung-galaxy-s26-plus": {
    amount: 332999,
    note: "256GB, Samsung Pakistan",
    sourceUrl: "https://www.samsung.com/pk/smartphones/galaxy-s26/buy/",
  },
};

const fmt = (n: number) => `Rs ${n.toLocaleString("en-US")}`;

export type PkPrice = {
  /** e.g. "Rs 390,999" or "≈ Rs 332,000" */
  text: string;
  official: boolean;
  /** Short explanation shown in small print */
  note: string;
  sourceUrl?: string;
};

/**
 * A real, published price for structured data (schema.org Offer), or null.
 * Uses the official Pakistan price when known, otherwise the official US launch price.
 * The approximate rupee conversion is never used here: it is an estimate, not a price.
 */
export function publishedPrice(d: Device): { price: number; currency: "PKR" | "USD"; url?: string } | null {
  const official = officialPkPrices[d.slug];
  if (official) return { price: official.amount, currency: "PKR", url: official.sourceUrl };
  if (d.priceUsd) return { price: d.priceUsd, currency: "USD" };
  return null;
}

export function pkPrice(d: Device): PkPrice | null {
  const official = officialPkPrices[d.slug];
  if (official) {
    return { text: fmt(official.amount), official: true, note: official.note, sourceUrl: official.sourceUrl };
  }
  if (d.priceUsd) {
    // Round to the nearest Rs 1,000: this is an estimate, not a shop price.
    const approx = Math.round((d.priceUsd * PKR_PER_USD) / 1000) * 1000;
    return {
      text: `≈ ${fmt(approx)}`,
      official: false,
      note: `Converted from US price at Rs ${PKR_PER_USD}/$; excludes PTA tax`,
    };
  }
  return null;
}
