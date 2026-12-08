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
export const leaks: LeakTracker[] = [
  {
    slug: "samsung-galaxy-s27-ultra",
    name: "Galaxy S27 Ultra",
    brand: "Samsung",
    category: "phones",
    expectedDate: "February 2027",
    expectedDateIsExact: false,
    summary:
      "Samsung's next Ultra is tipped for a February 2027 Unpacked with a Snapdragon 8 Elite Extreme Gen 6, a bigger battery of about 5,700 mAh, 60W charging and a higher price. Samsung has not confirmed anything yet.",
    updatedAt: "2026-12-09",
    expectations: [
      { label: "Launch", value: "Galaxy Unpacked, February 2027 (January also rumoured)", confidence: "likely" },
      { label: "Line-up", value: "Galaxy S27, S27+, a new S27 Pro and S27 Ultra", confidence: "rumor" },
      { label: "Chipset", value: "Snapdragon 8 Elite Extreme Gen 6 (Exynos 2700 possible in some markets)", confidence: "likely" },
      { label: "Display", value: "About 6.9-inch QHD+ with an improved Privacy Display", confidence: "likely" },
      { label: "Main camera", value: "200MP", confidence: "likely" },
      { label: "5× telephoto", value: "New 200MP sensor, or 50MP (reports disagree)", confidence: "rumor" },
      { label: "Selfie camera", value: "16MP, up from 12MP", confidence: "rumor" },
      { label: "Battery", value: "About 5,700 mAh (5,534 mAh rated in a China 3C listing), up from 5,000 mAh", confidence: "likely" },
      { label: "Charging", value: "60W wired, 25W wireless", confidence: "likely" },
      { label: "Price", value: "Higher than the S26 Ultra: €1,650 in Greece; about $1,399 rumoured in the US", confidence: "rumor" },
    ],
    timeline: [
      {
        date: "2026-12-04",
        title: "First prices leak, launch still set for February",
        body: "A Greek report puts the 256GB models at €1,149 (S27), €1,399 (S27+), €1,549 (S27 Pro) and €1,650 (S27 Ultra), about €200 more than the S26 Ultra, and says Unpacked is still planned for February with sales at the end of the month.",
        source: { name: "Notebookcheck (via Techmaniacs)", url: "https://www.notebookcheck.net/First-Samsung-Galaxy-S27-series-prices-leak-along-with-launch-window-and-specs.1467875.0.html" },
      },
      {
        date: "2026-11-12",
        title: "Specs round-up: 5,700 mAh battery, 60W charging, 16MP selfie camera",
        body: "Component leaks and a China 3C listing point to a 5,534 mAh rated battery (about 5,700 mAh typical), 60W wired charging, a 200MP main camera and a 16MP front camera. Reports still disagree on the 5× telephoto sensor.",
        source: { name: "Gulf News", url: "https://gulfnews.com/technology/samsung-galaxy-s27-ultra-camera-bigger-battery-and-everything-we-know-so-far-1.500744672" },
      },
    ],
  },
  {
    slug: "apple-iphone-18",
    name: "iPhone 18",
    brand: "Apple",
    category: "phones",
    expectedDate: "Spring 2027",
    expectedDateIsExact: false,
    summary:
      "Apple is reported to have moved the standard iPhone 18 to spring 2027, separate from the iPhone 18 Pro. Leaks point to a 6.3-inch 120Hz OLED, the 2 nm A20 chip and dual 48MP cameras. Apple has not confirmed it.",
    updatedAt: "2026-12-09",
    expectations: [
      { label: "Launch", value: "Spring 2027 (March or April), alongside the iPhone 18e and iPhone Air 2", confidence: "likely" },
      { label: "Display", value: "6.3-inch OLED, 1.5K resolution, 120Hz", confidence: "rumor" },
      { label: "Chipset", value: "Apple A20 (2 nm)", confidence: "likely" },
      { label: "Cameras", value: "Dual 48MP rear cameras", confidence: "rumor" },
      { label: "Battery", value: "Bigger than the iPhone 17 (no capacity given)", confidence: "rumor" },
      { label: "Price", value: "Expected to rise; no figure leaked", confidence: "rumor" },
    ],
    timeline: [
      {
        date: "2026-11-03",
        title: "Spring 2027 launch and first specs leak",
        body: "Tipster Digital Chat Station says Apple is targeting March or April 2027 for the iPhone 18, iPhone 18e and iPhone Air 2. The iPhone 18 is said to get a 6.3-inch 1.5K 120Hz OLED, the 2 nm A20 chip, dual 48MP cameras and a bigger battery, with a price rise but no figure.",
        source: { name: "Gagadget (via Digital Chat Station)", url: "https://gagadget.com/en/732726-base-iphone-18-leak-spring-2027-launch-2nm-chip-higher-price/" },
      },
    ],
  },
  {
    slug: "google-pixel-11a",
    name: "Pixel 11a",
    brand: "Google",
    category: "phones",
    expectedDate: "Spring 2027",
    expectedDateIsExact: false,
    summary:
      "Google's next budget Pixel is expected in spring 2027 with the same Tensor G6 chip as the Pixel 11, 8GB of RAM and a 6.3-inch display. Price has not leaked. Google has not confirmed anything.",
    updatedAt: "2026-12-09",
    expectations: [
      { label: "Launch", value: "Spring 2027 (February or March expected)", confidence: "likely" },
      { label: "Chipset", value: "Google Tensor G6 with Titan M3 security chip (up from Tensor G4)", confidence: "likely" },
      { label: "RAM", value: "8GB", confidence: "likely" },
      { label: "Display", value: "6.3-inch 1080p, 60–120Hz, up to 3,350 nits", confidence: "rumor" },
      { label: "Battery", value: "4,870 mAh minimum (about 5,000 mAh typical)", confidence: "rumor" },
      { label: "Cameras", value: "New front camera; rear cameras not known yet", confidence: "rumor" },
      { label: "Colours", value: "Black, silver, green and purple", confidence: "rumor" },
      { label: "Price", value: "Not leaked yet (Pixel 10a launched at $499)", confidence: "rumor" },
    ],
    timeline: [
      {
        date: "2026-11-24",
        title: "CAD renders show the design",
        body: "Exclusive CAD renders show the Pixel 11a's design, about 153.5 × 72.4 × 9 mm, with four colours. The report lists a 6.3-inch 60–120Hz display at up to 3,350 nits and says no price has leaked yet.",
        source: { name: "Android Headlines", url: "https://www.androidheadlines.com/google-pixel-11a" },
      },
      {
        date: "2026-07-17",
        title: "Key specs leak: Tensor G6, 8GB RAM",
        body: "A leak lists the Tensor G6 chip, 8GB of RAM, a 6.3-inch 1080p display, a 4,870 mAh battery and a new front camera, in Obsidian, Olive, Frost and Fog.",
        source: { name: "Android Authority (via Mystic Leaks)", url: "https://www.androidauthority.com/pixel-11a-spec-leak-3688924/" },
      },
    ],
  },
];
