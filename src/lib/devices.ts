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
  /** Optional extras for richer guide pages. */
  seoTitle?: string;
  updated?: string;
  intro?: (list: Device[]) => string[];
  table?: { label: string; value: (d: Device) => string }[];
  faq?: (list: Device[]) => { q: string; a: string }[];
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
    title: "Best Battery Life Phones (2026): Biggest Batteries Ranked",
    seoTitle: "Best Battery Life Phones 2026: Ranked by mAh",
    description:
      "The phones with the best battery life in 2026, ranked by official battery capacity, with charging speeds and Pakistan prices. Xiaomi 18, OnePlus 13, Pixel 11 Pro XL and more.",
    updated: "2026-12-16",
    pick: () =>
      devicesIn("phones")
        .filter((d) => d.scores.batteryMah)
        .sort((a, b) => b.scores.batteryMah! - a.scores.batteryMah!),
    reason: (d) => `${d.highlights.battery}${d.scores.chargingW ? `, ${d.scores.chargingW}W charging` : ""}`,
    intro: (list) => {
      const [a, b] = list;
      return [
        `Want a phone that lasts all day and then some? We ranked every phone on SpecSpy by its official battery capacity. ${a ? `${fullName(a)} leads with ${a.scores.batteryMah!.toLocaleString("en-US")} mAh` : ""}${b ? `, ahead of ${fullName(b)} at ${b.scores.batteryMah!.toLocaleString("en-US")} mAh` : ""}.`,
        "Bigger batteries usually mean longer screen time, but capacity is not the whole story. Chip efficiency, screen size and software matter too, which is why iPhones often last longer than their mAh suggests. We also list charging speed, because a fast top-up can matter as much as a big battery.",
      ];
    },
    table: [
      { label: "Battery", value: (d) => `${d.scores.batteryMah!.toLocaleString("en-US")} mAh` },
      { label: "Charging", value: (d) => (d.scores.chargingW ? `${d.scores.chargingW}W` : "—") },
    ],
    faq: (list) => {
      const top = list[0];
      const fastest = [...list].filter((d) => d.scores.chargingW).sort((a, b) => b.scores.chargingW! - a.scores.chargingW!)[0];
      const pixel = list.find((d) => d.brand === "Google");
      const samsung = list.find((d) => d.brand === "Samsung");
      return [
        top && {
          q: "Which phone has the best battery life in 2026?",
          a: `By official capacity, the ${fullName(top)} has the biggest battery on our list at ${top.scores.batteryMah!.toLocaleString("en-US")} mAh${top.scores.chargingW ? `, with ${top.scores.chargingW}W charging` : ""}.`,
        },
        fastest && {
          q: "Which phone charges the fastest?",
          a: `Among these phones, the ${fullName(fastest)} supports the fastest wired charging at ${fastest.scores.chargingW}W.`,
        },
        pixel && {
          q: "Which Google Pixel has the best battery?",
          a: `The ${fullName(pixel)} has the largest Pixel battery we list, at ${pixel.scores.batteryMah!.toLocaleString("en-US")} mAh.`,
        },
        samsung && {
          q: "Which Samsung phone has the best battery?",
          a: `The ${fullName(samsung)} leads Samsung's phones on our list with a ${samsung.scores.batteryMah!.toLocaleString("en-US")} mAh battery.`,
        },
        {
          q: "Does a bigger mAh number always mean longer battery life?",
          a: "Not always. Capacity is a good guide, but the chip, screen size, refresh rate and software also affect real battery life. Use mAh to compare phones of a similar size and price.",
        },
      ].filter(Boolean) as { q: string; a: string }[];
    },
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
