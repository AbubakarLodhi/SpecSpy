import type { Metadata } from "next";
import { site } from "./site";

const MAX_TITLE = 60;
const SUFFIX = ` | ${site.name}`;

/**
 * Pick the most descriptive title that still fits in Google's ~60-character
 * limit. Variants go from most keyword-rich to shortest; the first that fits
 * wins. The site name suffix is added only when it still fits.
 */
export function fitTitle(...variants: string[]): Metadata["title"] {
  for (const v of variants) {
    if (v.length + SUFFIX.length <= MAX_TITLE) return v;
    if (v.length <= MAX_TITLE) return { absolute: v };
  }
  return { absolute: variants[variants.length - 1] };
}

/** Trim a meta description to ~155 characters at a word boundary. */
export function clip(text: string, max = 155): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const end = cut.lastIndexOf(" ");
  return `${cut.slice(0, end > 80 ? end : cut.length).replace(/[,;:.\-–(]+$/, "")}…`;
}
