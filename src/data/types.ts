export type Category = "phones" | "laptops" | "watches";

export type SpecGroup = {
  /** e.g. "Display", "Performance", "Camera" */
  title: string;
  /** label -> value, shown in order */
  rows: [label: string, value: string][];
};

export type DeviceImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Who owns the image, shown as "Image: <credit>" */
  credit: string;
  /** Official page the image came from */
  sourceUrl: string;
  /** "contain" for product shots on a white background: show the whole image instead of cropping it to fill. */
  fit?: "cover" | "contain";
};

export type Device = {
  /** Official product image (filled in from data/images.ts) */
  image?: DeviceImage;
  slug: string; // URL: /specs/<slug>
  name: string; // "Galaxy S25 Ultra"
  brand: string; // "Samsung"
  category: Category;
  status: "released" | "upcoming" | "rumored";
  releaseDate: string; // ISO "2025-02-07"
  /** Launch price in USD (used for "best under $X" lists). */
  priceUsd?: number;
  /** Local prices, e.g. { PK: "PKR 459,999", IN: "₹1,29,999" } */
  localPrices?: Record<string, string>;
  /** Short facts shown on cards and used for "best" lists. */
  highlights: {
    display: string;
    chip: string;
    ram?: string;
    storage?: string;
    battery: string;
    mainCamera?: string;
    os: string;
    weight?: string;
  };
  /** Numbers used for ranking and comparison verdicts. */
  scores: {
    batteryMah?: number;
    batteryHours?: number;
    mainCameraMp?: number;
    refreshHz?: number;
    chargingW?: number;
  };
  specs: SpecGroup[];
  pros: string[];
  cons: string[];
  summary: string;
};

export type LeakConfidence = "confirmed" | "likely" | "rumor";

export type LeakTracker = {
  slug: string; // URL: /leaks/<slug>
  name: string; // "iPhone 18 Pro"
  brand: string;
  category: Category;
  /** Exact ISO date if announced, otherwise free text like "September 2027" */
  expectedDate: string;
  expectedDateIsExact: boolean;
  summary: string;
  updatedAt: string; // ISO
  /** What we expect, each with a confidence level. */
  expectations: { label: string; value: string; confidence: LeakConfidence }[];
  /** Newest first. */
  timeline: { date: string; title: string; body: string; source?: { name: string; url: string } }[];
};
