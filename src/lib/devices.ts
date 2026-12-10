import { devices } from "@/data/devices";
import type { Category, Device } from "@/data/types";

export const categories: { id: Category; label: string; singular: string; path: string }[] = [
  { id: "phones", label: "Phones", singular: "phone", path: "/phones" },
  { id: "laptops", label: "Laptops", singular: "laptop", path: "/laptops" },
  { id: "watches", label: "Watches", singular: "smartwatch", path: "/watches" },
];

export function categoryInfo(id: Category) {
  return categories.find((c) => c.id === id)!;
}

const byNewest = (a: Device, b: Device) => b.releaseDate.localeCompare(a.releaseDate);

export function allDevices() {
  return [...devices].sort(byNewest);
}

export function devicesIn(category: Category) {
  return allDevices().filter((d) => d.category === category);
}

export function getDevice(slug: string) {
  return devices.find((d) => d.slug === slug);
}

export function fullName(d: Device) {
  return d.name.toLowerCase().startsWith(d.brand.toLowerCase()) ? d.name : `${d.brand} ${d.name}`;
}

/* ---------- Comparisons: /compare/<a>-vs-<b> ---------- */

export function compareSlug(a: string, b: string) {
  const [x, y] = [a, b].sort();
  return `${x}-vs-${y}`;
}

export function parseCompareSlug(slug: string) {
  const parts = slug.split("-vs-");
  if (parts.length !== 2) return null;
  const a = getDevice(parts[0]);
  const b = getDevice(parts[1]);
  if (!a || !b || a.slug === b.slug) return null;
  return { a, b, canonical: compareSlug(a.slug, b.slug) };
}

/** Every pair of devices in the same category. */
export function allComparisons() {
  const pairs: { a: Device; b: Device; slug: string }[] = [];
  const list = allDevices();
  for (let i = 0; i < list.length; i++)
    for (let j = i + 1; j < list.length; j++)
      if (list[i].category === list[j].category)
        pairs.push({ a: list[i], b: list[j], slug: compareSlug(list[i].slug, list[j].slug) });
  return pairs;
}

export function comparisonsFor(device: Device) {
  return allComparisons().filter((p) => p.a.slug === device.slug || p.b.slug === device.slug);
}

/** Simple, honest verdict lines based on numbers we actually have. */
export function compareVerdicts(a: Device, b: Device) {
  const out: string[] = [];
  const n = (d: Device) => fullName(d);
  const cmp = (
    key: keyof Device["scores"],
    text: (winner: Device, loser: Device) => string,
  ) => {
    const x = a.scores[key];
    const y = b.scores[key];
    if (x == null || y == null || x === y) return;
    out.push(x > y ? text(a, b) : text(b, a));
  };
  cmp("batteryMah", (w, l) => `${n(w)} has the bigger battery (${w.highlights.battery} vs ${l.highlights.battery}).`);
  cmp("batteryHours", (w, l) => `${n(w)} lasts longer (${w.highlights.battery} vs ${l.highlights.battery}).`);
  cmp("chargingW", (w, l) => `${n(w)} charges faster (${w.scores.chargingW}W vs ${l.scores.chargingW}W).`);
  cmp("refreshHz", (w, l) => `${n(w)} has the smoother display (${w.scores.refreshHz}Hz vs ${l.scores.refreshHz}Hz).`);
  cmp("mainCameraMp", (w, l) => `${n(w)} has the higher-resolution main camera (${w.scores.mainCameraMp}MP vs ${l.scores.mainCameraMp}MP).`);
  if (a.priceUsd && b.priceUsd && a.priceUsd !== b.priceUsd) {
    const [cheap, pricey] = a.priceUsd < b.priceUsd ? [a, b] : [b, a];
    out.push(`${n(cheap)} is $${Number((pricey.priceUsd! - cheap.priceUsd!).toFixed(2))} cheaper at launch ($${cheap.priceUsd} vs $${pricey.priceUsd}).`);
  }
  return out;
}

/* ---------- "Best" lists: /best/<slug> ---------- */

export type BestList = {
  slug: string;
  title: string;
  description: string;
  pick: () => Device[];
  reason: (d: Device) => string;
};

export const bestLists: BestList[] = [
  {
    slug: "best-flagship-phones",
    title: "Best Flagship Phones",
    description: "The most powerful phones you can buy right now, ranked by launch date with full specs.",
    pick: () => devicesIn("phones").filter((d) => d.status === "released"),
    reason: (d) => `${d.highlights.chip}, ${d.highlights.display}, ${d.highlights.battery}`,
  },
  {
    slug: "best-phones-under-800",
    title: "Best Phones Under $800",
    description: "Great phones that launched at $800 or less, without paying flagship-Ultra prices.",
    pick: () =>
      devicesIn("phones")
        .filter((d) => d.priceUsd != null && d.priceUsd <= 800)
        .sort((a, b) => a.priceUsd! - b.priceUsd!),
    reason: (d) => `Launched at $${d.priceUsd} with ${d.highlights.chip}`,
  },
  {
    slug: "best-battery-life-phones",
    title: "Phones With the Best Battery Life",
    description: "Phones ranked by battery capacity, so you can get through a full day and more.",
    pick: () =>
      devicesIn("phones")
        .filter((d) => d.scores.batteryMah)
        .sort((a, b) => b.scores.batteryMah! - a.scores.batteryMah!),
    reason: (d) => `${d.highlights.battery}${d.scores.chargingW ? `, ${d.scores.chargingW}W charging` : ""}`,
  },
  {
    slug: "best-camera-phones",
    title: "Best Camera Phones",
    description: "Phones with the most capable camera systems, from 200MP sensors to 5× telephoto lenses.",
    pick: () =>
      devicesIn("phones")
        .filter((d) => d.specs.some((g) => g.title === "Camera" && g.rows.some(([l]) => l === "Telephoto")))
        .sort((a, b) => (b.scores.mainCameraMp ?? 0) - (a.scores.mainCameraMp ?? 0)),
    reason: (d) =>
      d.specs.find((g) => g.title === "Camera")!.rows.map(([l, v]) => `${l}: ${v}`).slice(0, 3).join(" · "),
  },
  {
    slug: "best-smartwatches",
    title: "Best Smartwatches",
    description: "The best smartwatches for iPhone and Android, compared on battery, health features and price.",
    pick: () => devicesIn("watches"),
    reason: (d) => `${d.highlights.battery}, ${d.highlights.chip}`,
  },
  {
    slug: "best-laptops",
    title: "Best Laptops",
    description: "The best laptops to buy right now for students, office work and creators, ranked with key specs, battery life and prices in Pakistan.",
    pick: () => devicesIn("laptops"),
    reason: (d) => `${d.highlights.chip}, ${d.highlights.ram} RAM, ${d.highlights.battery}`,
  },
];

export function getBestList(slug: string) {
  return bestLists.find((b) => b.slug === slug);
}
