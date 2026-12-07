import type { LeakTracker } from "./types";

/**
 * Leak & rumor trackers: one page per upcoming device, kept updated over time.
 * A single page that grows with every leak ranks much better than many tiny posts.
 *
 * Copy this template, fill it in, and add it to the array below:
 *
 * {
 *   slug: "brand-model-name",
 *   name: "Model Name",
 *   brand: "Brand",
 *   category: "phones",
 *   expectedDate: "September 2027",      // or "2027-09-15" when officially announced
 *   expectedDateIsExact: false,           // true only for an official date (shows a countdown)
 *   summary: "One or two sentences on what's expected.",
 *   updatedAt: "2026-12-06",
 *   expectations: [
 *     { label: "Chipset", value: "…", confidence: "likely" },   // confirmed | likely | rumor
 *   ],
 *   timeline: [   // newest first; always credit the original source
 *     { date: "2026-12-06", title: "…", body: "…", source: { name: "…", url: "https://…" } },
 *   ],
 * },
 */
export const leaks: LeakTracker[] = [];
