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

/** How close two devices are: price gap when both have one, otherwise release-date gap. */
function rivalDistance(a: Device, b: Device) {
  if (a.priceUsd && b.priceUsd) return Math.abs(Math.log(a.priceUsd / b.priceUsd));
  const days = Math.abs(Date.parse(a.releaseDate) - Date.parse(b.releaseDate)) / 864e5;
  return 0.5 + days / 365;
}

/**
 * The only comparisons Google may index. The other pairs stay reachable but are
 * noindexed and left out of the sitemap, so the site isn't judged on hundreds of
 * near-identical template pages. Add a pair here when people start searching for it.
 */
const featuredComparisons = new Set([
  // Most seen in Search Console, 7–24 December 2026 (highest first)
  "samsung-galaxy-s25-vs-samsung-galaxy-s25-ultra",
  "apple-iphone-17e-vs-apple-iphone-18-pro-max",
  "google-pixel-11-pro-vs-samsung-galaxy-s25",
  "apple-iphone-16-pro-vs-apple-iphone-18-pro",
  "apple-iphone-18-pro-vs-xiaomi-18",
  "apple-macbook-air-13-m4-vs-apple-macbook-pro-14-m6",
  "apple-iphone-16-pro-vs-apple-iphone-duo",
  "apple-iphone-16-pro-vs-apple-iphone-18-pro-max",
  "apple-macbook-air-13-m5-vs-apple-macbook-pro-m5-pro-max",
  "apple-iphone-18-pro-max-vs-xiaomi-18",
  "google-pixel-11-vs-samsung-galaxy-s25",
  "apple-macbook-air-13-m5-vs-apple-macbook-pro-14-m6",
  "apple-iphone-18-pro-max-vs-samsung-galaxy-s25-ultra",
  "apple-watch-series-10-vs-apple-watch-ultra-4",
  "apple-iphone-18-pro-vs-samsung-galaxy-s26-plus",
  "apple-iphone-16-vs-apple-iphone-18-pro-max",
  "google-pixel-11-pro-vs-samsung-galaxy-s25-ultra",
  "google-pixel-watch-5-vs-samsung-galaxy-watch-7",
  // Direct rivals among current flagships
  "apple-iphone-18-pro-max-vs-samsung-galaxy-s26-ultra",
  "google-pixel-11-pro-vs-samsung-galaxy-s26-ultra",
]);

export function isFeaturedComparison(slug: string) {
  return featuredComparisons.has(slug);
}

/** A device's comparisons: featured ones first, then closest rivals. */
export function comparisonsFor(device: Device) {
  const distance = (p: { a: Device; b: Device }) => rivalDistance(p.a, p.b);
  return allComparisons()
    .filter((p) => p.a.slug === device.slug || p.b.slug === device.slug)
    .sort((x, y) => Number(isFeaturedComparison(y.slug)) - Number(isFeaturedComparison(x.slug)) || distance(x) - distance(y));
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

/* Small helpers for guide page tables and FAQs. */
const usd = (d: Device) => (d.priceUsd ? `$${d.priceUsd.toLocaleString("en-US")}` : "—");
const row = (d: Device, group: string, label: string) =>
  d.specs.find((g) => g.title === group)?.rows.find(([l]) => l === label)?.[1];
const qa = (items: ({ q: string; a: string } | false | undefined)[]) => items.filter(Boolean) as { q: string; a: string }[];
const UPDATED = "2026-12-16";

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
    title: "Best Flagship Phones (2026): Top Phones Compared",
    seoTitle: "Best Flagship Phones 2026: Specs and Prices",
    description:
      "The best flagship phones of 2026 compared: iPhone 18 Pro, Galaxy S26 Ultra, Pixel 11 Pro, Xiaomi 18 and more, with chips, cameras, batteries and prices.",
    updated: UPDATED,
    pick: () => devicesIn("phones").filter((d) => d.status === "released"),
    reason: (d) => `${d.highlights.chip} · ${d.highlights.display}`,
    intro: (list) => [
      `These are the ${list.length} released phones on SpecSpy, newest first. Each one is listed with its chip, display and launch price, so you can quickly see what you get for the money.`,
      "Not sure which to pick? iPhones suit people who already use a Mac or iPad, Pixels have the cleanest Android software and the longest updates, Samsung's Ultra phones have the most features, and Chinese brands like Xiaomi and OnePlus give the biggest batteries and fastest charging.",
    ],
    table: [
      { label: "Chip", value: (d) => d.highlights.chip },
      { label: "Battery", value: (d) => d.highlights.battery },
      { label: "Launch price", value: usd },
    ],
    faq: (list) => {
      const newest = list[0];
      const priciest = [...list].filter((d) => d.priceUsd).sort((a, b) => b.priceUsd! - a.priceUsd!)[0];
      const cheapest = [...list].filter((d) => d.priceUsd).sort((a, b) => a.priceUsd! - b.priceUsd!)[0];
      return qa([
        newest && { q: "What is the newest flagship phone?", a: `The newest phone on our list is the ${fullName(newest)}, released ${newest.releaseDate}.` },
        cheapest && { q: "What is the cheapest phone on this list?", a: `The ${fullName(cheapest)} has the lowest launch price here, at ${usd(cheapest)}.` },
        priciest && { q: "What is the most expensive flagship phone?", a: `The ${fullName(priciest)} launched at ${usd(priciest)}, the highest price on our list.` },
        { q: "Are these prices the same in Pakistan?", a: "No. We list US launch prices for comparison. Pakistan prices are higher because of PTA tax and import costs; see each phone's spec page for official Pakistan prices where available." },
      ]);
    },
  },

  {
    slug: "best-phones-under-800",
    title: "Best Phones Under $800 (2026)",
    seoTitle: "Best Phones Under $800 in 2026",
    description:
      "The best phones under $800 in 2026, sorted by price: great cameras, smooth displays and long software support without paying for an Ultra or Pro Max.",
    updated: UPDATED,
    pick: () =>
      devicesIn("phones")
        .filter((d) => d.priceUsd != null && d.priceUsd <= 800)
        .sort((a, b) => a.priceUsd! - b.priceUsd!),
    reason: (d) => `Launched at $${d.priceUsd} with ${d.highlights.chip}`,
    intro: (list) => [
      `You don't need to spend $1,200 or more for a great phone. These ${list.length} phones launched at $800 or less, sorted from cheapest to most expensive${list[0] ? `, starting with the ${fullName(list[0])} at ${usd(list[0])}` : ""}.`,
      "At this price you still get flagship-class chips, good cameras and years of updates. What you usually give up is a telephoto zoom camera, the brightest screens and the fastest charging.",
    ],
    table: [
      { label: "Launch price", value: usd },
      { label: "Chip", value: (d) => d.highlights.chip },
      { label: "Battery", value: (d) => d.highlights.battery },
    ],
    faq: (list) =>
      qa([
        list[0] && { q: "What is the cheapest good phone in 2026?", a: `The cheapest phone on this list is the ${fullName(list[0])}, which launched at ${usd(list[0])}.` },
        { q: "Is a phone under $800 good enough?", a: "Yes for most people. Phones in this range handle social media, games, photos and video well. Spend more only if you want a zoom camera, a bigger screen or the longest battery life." },
        { q: "What do these phones cost in Pakistan?", a: "Prices in Pakistan are higher than US prices because of PTA tax and import duties. Check each phone's spec page for official Pakistan prices where available." },
      ]),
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
    title: "Best Camera Phones (2026): Zoom, Night and Portrait",
    seoTitle: "Best Camera Phones 2026: Ranked and Compared",
    description:
      "The best camera phones of 2026 with telephoto zoom, ranked by main camera resolution: Xiaomi 18, Galaxy S26 Ultra, Pixel 11 Pro, iPhone 18 Pro and more.",
    updated: UPDATED,
    pick: () =>
      devicesIn("phones")
        .filter((d) => d.specs.some((g) => g.title === "Camera" && g.rows.some(([l]) => l === "Telephoto")))
        .sort((a, b) => (b.scores.mainCameraMp ?? 0) - (a.scores.mainCameraMp ?? 0)),
    reason: (d) =>
      d.specs.find((g) => g.title === "Camera")!.rows.map(([l, v]) => `${l}: ${v}`).slice(0, 3).join(" · "),
    intro: (list) => [
      `Every phone here has a telephoto (zoom) camera, which is the biggest difference between a good camera phone and a great one. We rank them by main camera resolution${list[0] ? `, led by the ${fullName(list[0])} with a ${list[0].scores.mainCameraMp}MP main sensor` : ""}.`,
      "Megapixels are only part of the story. Sensor size, zoom range and image processing matter just as much, which is why Pixels and iPhones take excellent photos with 48–50MP cameras. Check the zoom column if you shoot concerts, sports or wildlife.",
    ],
    table: [
      { label: "Main", value: (d) => (d.scores.mainCameraMp ? `${d.scores.mainCameraMp}MP` : "—") },
      { label: "Telephoto", value: (d) => (row(d, "Camera", "Telephoto") ?? "—").split(",").slice(0, 2).join(",") },
    ],
    faq: (list) =>
      qa([
        list[0] && { q: "Which phone has the highest-resolution camera?", a: `The ${fullName(list[0])} has the highest-resolution main camera on our list at ${list[0].scores.mainCameraMp}MP.` },
        { q: "Is a 200MP camera better than 50MP?", a: "Not automatically. More megapixels help with cropping and detail in good light, but sensor size and processing decide low-light and portrait quality." },
        { q: "Do I need a telephoto camera?", a: "If you often zoom in on people, pets, sports or buildings, yes. A real telephoto lens keeps zoomed photos sharp, while digital zoom quickly loses detail." },
      ]),
  },

  {
    slug: "best-smartwatches",
    title: "Best Smartwatches (2026) for iPhone and Android",
    seoTitle: "Best Smartwatches 2026: Apple, Samsung, Google",
    description:
      "The best smartwatches of 2026 for iPhone and Android: Apple Watch Series 12 and Ultra 4, Galaxy Watch 9, Pixel Watch 5, Huawei Watch Air and more, with battery life and prices.",
    updated: UPDATED,
    pick: () => devicesIn("watches"),
    reason: (d) => `${d.highlights.battery}, ${d.highlights.chip}`,
    intro: (list) => [
      `We compare ${list.length} smartwatches from Apple, Samsung, Google and Huawei on battery life, health features and price.`,
      "The most important rule: Apple Watches only work with iPhones. Samsung and Google watches work with Android phones, and Huawei watches work with both Android and iPhone.",
    ],
    table: [
      { label: "Battery", value: (d) => d.highlights.battery },
      { label: "Works with", value: (d) => (d.brand === "Apple" ? "iPhone" : d.brand === "Huawei" ? "Android, iPhone" : "Android") },
      { label: "Launch price", value: usd },
    ],
    faq: (list) => {
      const apple = list.find((d) => d.brand === "Apple");
      const cheapest = [...list].filter((d) => d.priceUsd).sort((a, b) => a.priceUsd! - b.priceUsd!)[0];
      return qa([
        apple && { q: "What is the best smartwatch for iPhone?", a: `An Apple Watch, such as the ${fullName(apple)}, works best with an iPhone. Huawei watches also connect to iPhones but with fewer features.` },
        { q: "What is the best smartwatch for Android?", a: "Samsung Galaxy Watch and Google Pixel Watch models run Wear OS and work best with Android phones, especially Samsung and Pixel phones." },
        cheapest && { q: "What is the cheapest smartwatch on this list?", a: `The ${fullName(cheapest)} has the lowest launch price here, at ${usd(cheapest)}.` },
        { q: "Can an Apple Watch work with an Android phone?", a: "No. Apple Watch needs an iPhone to set up and use." },
      ]);
    },
  },

  {
    slug: "best-laptops",
    title: "Best Laptops (2026): MacBook, Dell XPS and Galaxy Book",
    seoTitle: "Best Laptops 2026: MacBook, XPS and Galaxy Book",
    description:
      "The best laptops of 2026 compared: MacBook Air M5, MacBook Pro M6, Dell XPS 14 and Galaxy Book6 Ultra, with chips, battery life and launch prices.",
    updated: UPDATED,
    pick: () => devicesIn("laptops"),
    reason: (d) => `${d.highlights.chip} · ${d.highlights.battery}`,
    intro: (list) => {
      const cheapest = [...list].filter((d) => d.priceUsd).sort((a, b) => a.priceUsd! - b.priceUsd!)[0];
      return [
        `We compare ${list.length} premium laptops on chip, battery life and price${cheapest ? `, starting at ${usd(cheapest)} for the ${fullName(cheapest)}` : ""}.`,
        "For students and everyday work, a MacBook Air gives the best battery life for the money. For video editing and heavy work, look at the MacBook Pro. If you need Windows, the Dell XPS 14 and Galaxy Book6 Ultra are the premium picks.",
      ];
    },
    table: [
      { label: "Chip", value: (d) => d.highlights.chip },
      { label: "Battery", value: (d) => d.highlights.battery },
      { label: "Launch price", value: usd },
    ],
    faq: (list) => {
      const cheapest = [...list].filter((d) => d.priceUsd).sort((a, b) => a.priceUsd! - b.priceUsd!)[0];
      return qa([
        cheapest && { q: "What is the cheapest laptop on this list?", a: `The ${fullName(cheapest)} launched at ${usd(cheapest)}, the lowest price here.` },
        { q: "Which laptop is best for students?", a: "A MacBook Air is the easiest recommendation: it is light, silent and lasts all day. Choose a Windows laptop if your course needs Windows-only software." },
        { q: "MacBook or Windows laptop?", a: "MacBooks lead on battery life and build quality. Windows laptops like the Dell XPS 14 and Galaxy Book6 Ultra are better if you need Windows apps or games." },
      ]);
    },
  },

];

export function getBestList(slug: string) {
  return bestLists.find((b) => b.slug === slug);
}
