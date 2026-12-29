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
      "Samsung's next Ultra is tipped for a February 2027 Unpacked with a Snapdragon 8 Elite Extreme Gen 6, a brighter 3,000-nit display, a bigger battery of about 5,700 mAh, 60W charging and a higher price. The dedicated 3× camera may be dropped, and the latest leaks say RAM and storage stay on LPDDR5X and UFS 4.0. Samsung has not confirmed anything yet.",
    updatedAt: "2026-12-29",
    expectations: [
      { label: "Launch", value: "Galaxy Unpacked, February 2027 (January also rumoured)", confidence: "likely" },
      { label: "Line-up", value: "Galaxy S27, S27+, a new S27 Pro and S27 Ultra", confidence: "rumor" },
      { label: "Chipset", value: "Snapdragon 8 Elite Extreme Gen 6 (Exynos 2700 possible in some markets)", confidence: "likely" },
      { label: "Display", value: "About 6.9-inch QHD+, up to 3,000 nits (S26 Ultra: 2,600), with a Privacy Display about 40% brighter in privacy mode", confidence: "rumor" },
      { label: "Size", value: "163.76 × 78.25 × 7.97 mm, 12.53 mm at the 4.56 mm camera bump (CAD-based), S Pen kept", confidence: "rumor" },
      { label: "Colours", value: "Aqua Blue, Blue Black, Cream, Pink Vanilla and Raspberry", confidence: "rumor" },
      { label: "Memory and storage", value: "LPDDR5X RAM and UFS 4.0 storage, same as the S26 Ultra (earlier LPDDR6 rumours now disputed)", confidence: "rumor" },
      { label: "Main camera", value: "200MP", confidence: "likely" },
      { label: "3× telephoto", value: "Dropped; 3× zoom cropped from the 200MP main sensor instead. Laser autofocus may also go", confidence: "likely" },
      { label: "5× telephoto", value: "New 200MP sensor, or 50MP (reports disagree)", confidence: "rumor" },
      { label: "Selfie camera", value: "16MP, up from 12MP", confidence: "rumor" },
      { label: "Battery", value: "About 5,700 mAh (5,534 mAh rated in a China 3C listing), up from 5,000 mAh", confidence: "likely" },
      { label: "Charging", value: "60W wired, 25W wireless", confidence: "likely" },
      { label: "Price", value: "Higher than the S26 Ultra: €1,650 in Greece; $1,499 in the latest US leak (earlier rumour: $1,399)", confidence: "rumor" },
    ],
    timeline: [
      {
        date: "2026-12-29",
        title: "Leaker says 3× photos look worse than the S26 Ultra's",
        body: "Ice Universe claims the S27 Ultra's 3× photos, which would be cropped from the 200MP main camera, look worse than those from the S26 Ultra's dedicated 3× camera, with smearing, heavy sharpening and visible noise. Samsung could still improve its processing before launch.",
        source: { name: "International Business Times (via Ice Universe)", url: "https://www.ibtimes.co.uk/samsung-galaxy-s27-ultra-3x-zoom-camera-leak-1841587" },
      },
      {
        date: "2026-12-26",
        title: "Five colours leak, and Unpacked tipped for February again",
        body: "Evan Blass lists five S27 Ultra colours: Aqua Blue, Blue Black, Cream, Pink Vanilla and Raspberry. Asked about Galaxy Unpacked, the leaker replied that it is planned for February, without giving a day. SamMobile thinks Raspberry may be sold only on Samsung.com. Samsung has not confirmed any of this.",
        source: { name: "SamMobile (via Evan Blass)", url: "https://www.sammobile.com/news/galaxy-s27-ultra-colors-and-launch-timeframe-leak/" },
      },
      {
        date: "2026-12-18",
        title: "No LPDDR6 or UFS 5.0, and a brighter Privacy Display",
        body: "Ice Universe claims the whole S27 range, Ultra included, keeps LPDDR5X RAM and UFS 4.0 storage, contradicting a November rumour of LPDDR6 on the 512GB Ultra. The same leaker says Privacy Display 2.0 is about 40% brighter in privacy mode than on the S26 Ultra.",
        source: { name: "Notebookcheck (via Ice Universe)", url: "https://www.notebookcheck.net/Galaxy-S27-Ultra-may-not-get-LPDDR6-or-UFS-5-0-after-all-new-leaks-suggest.1482595.0.html" },
      },
      {
        date: "2026-12-17",
        title: "Camera bump measured at 4.56 mm",
        body: "Ice Universe says the camera island rises 2.36 mm and the lens rings another 2.20 mm. On a 7.97 mm body, that makes the phone 12.53 mm thick at the cameras.",
        source: { name: "SamMobile (via Ice Universe)", url: "https://www.sammobile.com/news/samsung-galaxy-s27-ultra-camera-bump-size-leak/" },
      },
      {
        date: "2026-12-07",
        title: "3,000-nit display and a \"virtual\" 3× zoom",
        body: "Ice Universe says the S27 Ultra's screen peaks at 3,000 nits, 400 more than the S26 Ultra. One UI 9.5 beta code also hints that the 3× telephoto is replaced by a crop from the 200MP main camera, while the 5× stays. Neither claim is confirmed.",
        source: { name: "Gadget Review (via Ice Universe)", url: "https://www.gadgetreview.com/samsung-galaxy-s27-ultra-leak-reveals-bright-3000-nit-display-and-virtual-3x-zoom" },
      },
      {
        date: "2026-12-04",
        title: "First prices leak, launch still set for February",
        body: "A Greek report puts the 256GB models at €1,149 (S27), €1,399 (S27+), €1,549 (S27 Pro) and €1,650 (S27 Ultra), about €200 more than the S26 Ultra, and says Unpacked is still planned for February with sales at the end of the month.",
        source: { name: "Notebookcheck (via Techmaniacs)", url: "https://www.notebookcheck.net/First-Samsung-Galaxy-S27-series-prices-leak-along-with-launch-window-and-specs.1467875.0.html" },
      },
      {
        date: "2026-12-03",
        title: "Ultra to get a better Privacy Display than the S27 Pro",
        body: "Tipster Lanzuk says the Ultra gets a hardware-improved Privacy Display that fixes current issues, while the S27 Pro keeps roughly the S26 Ultra's version. The tipster rates this only 60% certain.",
        source: { name: "Android Authority", url: "https://www.androidauthority.com/samsung-galaxy-s27-ultra-ultra-pro-privacy-display-leak-3742553/" },
      },
      {
        date: "2026-11-24",
        title: "Laser autofocus may be dropped with the 3× camera",
        body: "Ice Universe claims the S27 Ultra loses its laser autofocus module as well as the 3× telephoto, leaving three rear cameras. What replaces it for focusing is not known.",
        source: { name: "Android Authority (via Ice Universe)", url: "https://www.androidauthority.com/galaxy-s27-ultra-laser-autofocus-leak-3738654/" },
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
    slug: "xiaomi-18",
    name: "Xiaomi 18",
    brand: "Xiaomi",
    category: "phones",
    expectedDate: "Launched 10 December 2026 (China); global date not announced",
    expectedDateIsExact: false,
    summary:
      "The Xiaomi 18 is now official in China, from ¥5,499. Xiaomi confirmed a 6.4-inch 120Hz AMOLED, Snapdragon 8 Elite Gen 6, two 200MP Leica cameras and a 7,250 mAh battery with 100W wired and 50W wireless charging. A global launch has not been announced.",
    updatedAt: "2026-12-12",
    expectations: [
      { label: "Launch", value: "Launched in China on 10 December 2026; global launch not confirmed", confidence: "confirmed" },
      { label: "Display", value: "6.4-inch flat AMOLED, 2436 × 1120, 120Hz, 4,000 nits peak", confidence: "confirmed" },
      { label: "Cameras", value: "Leica 200MP main + 200MP periscope (3.2×) + 50MP ultrawide; 50MP front", confidence: "confirmed" },
      { label: "Chipset", value: "Snapdragon 8 Elite Gen 6 (2 nm)", confidence: "confirmed" },
      { label: "Battery", value: "7,250 mAh (Xiaomi 17: 7,000 mAh)", confidence: "confirmed" },
      { label: "Charging", value: "100W wired, 50W wireless, 27W reverse wired", confidence: "confirmed" },
      { label: "Durability", value: "IP68 and a 3D ultrasonic fingerprint sensor (IP69 was rumoured but Xiaomi lists only IP68)", confidence: "confirmed" },
      { label: "Colours", value: "White, black and icy purple", confidence: "confirmed" },
      { label: "Price", value: "China: ¥5,499 (12/256GB) to ¥7,499 (16GB/1TB); global price not announced", confidence: "confirmed" },
    ],
    timeline: [
      {
        date: "2026-12-10",
        title: "Xiaomi 18 launches in China from ¥5,499",
        body: "Xiaomi's official store lists four versions: ¥5,499 (12GB/256GB), ¥5,799 (12GB/512GB), ¥6,299 (16GB/512GB) and ¥7,499 (16GB/1TB). The spec sheet confirms the Snapdragon 8 Elite Gen 6, 7,250 mAh battery, 100W/50W charging and IP68. See the full Xiaomi 18 specs page.",
        source: { name: "Xiaomi (official store)", url: "https://www.mi.com/shop/buy/detail?product_id=25971" },
      },
      {
        date: "2026-12-07",
        title: "Launch date confirmed: 10 December in China",
        body: "Xiaomi announced on Weibo that the Xiaomi 18 launches in China on 10 December, showed it in white and purple, and confirmed the 6.4-inch flat display with 0.99 mm bezels. Reports put the battery at 7,200–7,250 mAh; charging is still unconfirmed.",
        source: { name: "Tech Advisor", url: "https://www.techadvisor.com/article/3307617/xiaomi-18-flagship-has-an-official-release-date.html" },
      },
      {
        date: "2026-12-03",
        title: "Xiaomi teases two 200MP Leica cameras",
        body: "Xiaomi's official teaser confirms a 200MP main camera and a 200MP periscope telephoto, the first 200MP periscope on a standard Xiaomi flagship. Leaks add a Snapdragon 8 Elite Gen 6, a 120Hz OLED and IP68/IP69 protection.",
        source: { name: "Beebom", url: "https://gadgets.beebom.com/news/xiaomi-18-dual-200-mp-cameras-launch-confirmed" },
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
      "Apple is reported to have moved the standard iPhone 18 to spring 2027, separate from the iPhone 18 Pro. Bloomberg's Mark Gurman expects it among Apple's first launches of 2027. Leaks point to a 6.3-inch 120Hz OLED, the 2 nm A20 chip and dual 48MP cameras. Apple has not confirmed it.",
    updatedAt: "2026-12-29",
    expectations: [
      { label: "Launch", value: "Early 2027 (February to April), alongside the iPhone 18e; iPhone Air 2 may come later", confidence: "likely" },
      { label: "Display", value: "6.3-inch OLED, 1.5K resolution, 120Hz (one leaker says it may be dimmer than the iPhone 17 to cut costs)", confidence: "rumor" },
      { label: "Chipset", value: "Apple A20 (2 nm)", confidence: "likely" },
      { label: "Cameras", value: "Dual 48MP rear cameras", confidence: "rumor" },
      { label: "Design", value: "Two stacked lenses on a flat glass back, without the iPhone 17's raised camera bump", confidence: "rumor" },
      { label: "Battery", value: "Bigger than the iPhone 17 (no capacity given)", confidence: "rumor" },
      { label: "Price", value: "Expected to rise; no figure leaked", confidence: "rumor" },
    ],
    timeline: [
      {
        date: "2026-12-24",
        title: "Dummy units show a flat back without the camera bump",
        body: "Sonny Dickson shared a photo of iPhone 18, iPhone 18e and iPhone Air 2 dummy units. The iPhone 18 has two lenses on a flat back instead of the iPhone 17's raised bump, the 18e keeps a single camera, and the Air 2 gains a second one. Dummies only show the expected shape, not the final phone.",
        source: { name: "Android Headlines (via Sonny Dickson)", url: "https://www.androidheadlines.com/2026/12/apple-iphone-18-dummy-units.html" },
      },
      {
        date: "2026-12-07",
        title: "Gurman: iPhone 18 among Apple's first 2027 launches",
        body: "Bloomberg's Mark Gurman says Apple's first new products of 2027 should be the iPhone 18e and iPhone 18, with a new entry-level iPad, MacBook Neo and MacBook Air. He describes the iPhone 18 as mostly an iPhone 17 with the new A20 chip. The iPhone Air 2 may follow later.",
        source: { name: "MacRumors (via Bloomberg's Mark Gurman)", url: "https://macrumors.com/2026/12/07/apples-first-new-products-of-2027-rumored" },
      },
      {
        date: "2026-11-03",
        title: "Spring 2027 launch and first specs leak",
        body: "Tipster Digital Chat Station says Apple is targeting March or April 2027 for the iPhone 18, iPhone 18e and iPhone Air 2. The iPhone 18 is said to get a 6.3-inch 1.5K 120Hz OLED, the 2 nm A20 chip, dual 48MP cameras and a bigger battery, with a price rise but no figure.",
        source: { name: "Gagadget (via Digital Chat Station)", url: "https://gagadget.com/en/732726-base-iphone-18-leak-spring-2027-launch-2nm-chip-higher-price/" },
      },
      {
        date: "2026-04-22",
        title: "Leaker: standard iPhone 18 may be downgraded to cut costs",
        body: "Weibo leaker Fixed Focus Digital claims Apple will cut costs on the standard iPhone 18, bringing it closer to the iPhone 18e, most likely with a less bright screen and a cut-down A20 chip. This comes from a single source and has not been confirmed.",
        source: { name: "MacRumors (via Fixed Focus Digital)", url: "https://macrumors.com/2026/04/22/leaker-apple-downgrade-iphone-18-two-ways/" },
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
      "Google's next budget Pixel showed up early on a JB Hi-Fi store display in Australia, listing the Tensor G6 chip, 8GB of RAM, a 6.3-inch 3,300-nit screen and over 36 hours of battery life. Launch is expected in early 2027. Price has not leaked, and Google has not confirmed anything.",
    updatedAt: "2026-12-26",
    expectations: [
      { label: "Launch", value: "Early 2027 (February or March expected)", confidence: "likely" },
      { label: "Chipset", value: "Google Tensor G6 with Titan M3 security chip (up from Tensor G4)", confidence: "likely" },
      { label: "RAM", value: "8GB", confidence: "likely" },
      { label: "Display", value: "6.3-inch Actua, 60–120Hz, up to 3,300 nits (3,350 in an earlier leak)", confidence: "likely" },
      { label: "Battery", value: "Over 36 hours claimed (Pixel 10a: 30+ hours); 4,870 mAh minimum rumoured", confidence: "likely" },
      { label: "Cameras", value: "Upgraded selfie camera with autofocus; smaller, rounded rear camera housing; rear sensors not known", confidence: "likely" },
      { label: "Colours", value: "Black, silver, green and purple", confidence: "rumor" },
      { label: "Price", value: "Reports range from $559 to $599, up from the Pixel 10a's $499 (not reliable yet)", confidence: "rumor" },
    ],
    timeline: [
      {
        date: "2026-12-18",
        title: "Store display leaks the specs",
        body: "A Reddit user spotted the unannounced Pixel 11a on an interactive display at a JB Hi-Fi store in Australia. The material lists the Tensor G6 with a claimed 60% speed boost, 8GB of RAM, a 6.3-inch Actua display at up to 3,300 nits, over 36 hours of battery life and an autofocus selfie camera. No price was shown, and the phone was not in stock.",
        source: { name: "Android Authority", url: "https://www.androidauthority.com/google-pixel-11a-retail-leak-specs-3748143/" },
      },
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
  {
    slug: "samsung-galaxy-a58",
    name: "Galaxy A58",
    brand: "Samsung",
    category: "phones",
    expectedDate: "March 2027",
    expectedDateIsExact: false,
    summary:
      "Samsung's next mid-range Galaxy A phone is tipped for March 2027 with a flatter frame and a slightly thicker body. Leaks point to the same Exynos 1680 chip and cameras as the Galaxy A57, while reports disagree on whether the battery grows to 6,000 mAh. Samsung has not confirmed anything yet.",
    updatedAt: "2026-12-29",
    expectations: [
      { label: "Launch", value: "Around March 2027", confidence: "rumor" },
      { label: "Chipset", value: "Exynos 1680, same as the Galaxy A57", confidence: "rumor" },
      { label: "Memory and storage", value: "8GB RAM, storage from 128GB", confidence: "rumor" },
      { label: "Display", value: "About 6.7-inch flat OLED", confidence: "likely" },
      { label: "Design", value: "Flat frame without the raised Key Island around the buttons; 161.7 × 77.0 × 7.64 mm (CAD-based)", confidence: "likely" },
      { label: "Rear cameras", value: "50MP main, 12MP ultra-wide and 5MP macro, same as the A57", confidence: "rumor" },
      { label: "Selfie camera", value: "12MP", confidence: "rumor" },
      { label: "Battery", value: "6,000 mAh or 5,000 mAh (reports disagree)", confidence: "rumor" },
      { label: "Charging", value: "45W wired", confidence: "likely" },
      { label: "Software", value: "Android 17 with One UI 9.5", confidence: "likely" },
      { label: "Colours", value: "Black, Cream, Light Blue and Deep Green", confidence: "rumor" },
      { label: "Price", value: "About €600 in Europe", confidence: "rumor" },
    ],
    timeline: [
      {
        date: "2026-12-24",
        title: "Deep Green colour leaks",
        body: "Telegram channel The Cipher Project reports a Deep Green Galaxy A58, alongside Black, Cream and Light Blue. The cheaper Galaxy A38 also appeared in a benchmark listing with 8GB of RAM. Both phones are expected around March 2027.",
        source: { name: "Android Headlines (via The Cipher Project)", url: "https://www.androidheadlines.com/2026/12/galaxy-a38-8gb-ram-galaxy-a58-deep-green-leak.html" },
      },
      {
        date: "2026-12-07",
        title: "Renders show a flatter frame and thicker body",
        body: "CAD-based renders from OnLeaks and Smartphone Checker show the A58 without the raised Key Island around its buttons. It measures 161.7 × 77.0 × 7.64 mm, 0.74 mm thicker than the A57, which could make room for a rumoured 6,000 mAh battery. The report also lists the Exynos 1680 and 8GB of RAM.",
        source: { name: "SamMobile (via OnLeaks and Smartphone Checker)", url: "https://www.sammobile.com/news/galaxy-a58-images-leak-ditch-key-island-design/" },
      },
    ],
  },
];
