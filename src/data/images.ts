import type { DeviceImage } from "./types";

/**
 * Official manufacturer images (press/newsroom and product pages), resized to 1200px
 * and stored in /public/images/devices. Used for editorial coverage, with credit.
 * To add one: save the image in /public/images/devices and add an entry here.
 */
const apple = "Apple";
const samsung = "Samsung";
const google = "Google";
const xiaomi = "Xiaomi";
const huawei = "Huawei";

export const deviceImages: Record<string, DeviceImage> = {
  "huawei-pura-x-max": { src: "/images/devices/huawei-pura-x-max.jpg", width: 1200, height: 600, fit: "contain", alt: "Huawei Pura X Max folded in the hand and unfolded", credit: huawei, sourceUrl: "https://consumer.huawei.com/en/phones/pura-x-max/" },
  "huawei-watch-air": { src: "/images/devices/huawei-watch-air.jpg", width: 900, height: 858, fit: "contain", alt: "Huawei Watch Air in silver and gold", credit: huawei, sourceUrl: "https://consumer.huawei.com/en/wearables/watch-air/" },
  "apple-iphone-18-pro": { src: "/images/devices/iphone-18-pro-2up.jpg", width: 1200, height: 630, alt: "Apple iPhone 18 Pro", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/" },
  "apple-iphone-18-pro-max": { src: "/images/devices/iphone-18-pro-2up.jpg", width: 1200, height: 630, alt: "Apple iPhone 18 Pro and iPhone 18 Pro Max", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/" },
  "apple-iphone-duo": { src: "/images/devices/iphone-duo.jpg", width: 1200, height: 630, alt: "Apple iPhone Duo foldable, unfolded", credit: apple, sourceUrl: "https://www.apple.com/iphone-duo/" },
  "apple-iphone-17e": { src: "/images/devices/iphone-17e.jpg", width: 1200, height: 630, alt: "Apple iPhone 17e", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2026/03/apple-introduces-iphone-17e/" },
  "apple-iphone-16-pro": { src: "/images/devices/iphone-16-pro.jpg", width: 1200, height: 630, alt: "Apple iPhone 16 Pro", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2024/09/apple-debuts-iphone-16-pro-and-iphone-16-pro-max/" },
  "apple-iphone-16": { src: "/images/devices/iphone-16.jpg", width: 1200, height: 630, alt: "Apple iPhone 16", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2024/09/apple-introduces-iphone-16-and-iphone-16-plus/" },
  "apple-macbook-air-13-m5": { src: "/images/devices/macbook-air-m5.jpg", width: 1200, height: 630, alt: "Apple MacBook Air with M5", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/" },
  "apple-macbook-air-13-m4": { src: "/images/devices/macbook-air-m4.jpg", width: 1200, height: 630, alt: "Apple MacBook Air with M4 in sky blue", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2025/03/apple-introduces-the-new-macbook-air-with-the-m4-chip-and-a-sky-blue-color/" },
  "apple-watch-series-12": { src: "/images/devices/watch-series-12.jpg", width: 1200, height: 630, alt: "Apple Watch Series 12", credit: apple, sourceUrl: "https://www.apple.com/apple-watch-series-12/" },
  "apple-watch-series-10": { src: "/images/devices/watch-series-10.jpg", width: 1200, height: 630, alt: "Apple Watch Series 10", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2024/09/introducing-apple-watch-series-10/" },

  "samsung-galaxy-s26-ultra": { src: "/images/devices/s26-ultra.jpg", width: 1200, height: 800, alt: "Samsung Galaxy S26 Ultra with S Pen", credit: samsung, sourceUrl: "https://www.samsung.com/us/smartphones/galaxy-s26-ultra/" },
  "samsung-galaxy-s26-plus": { src: "/images/devices/s26-series.jpg", width: 1200, height: 900, alt: "Samsung Galaxy S26 series lineup", credit: samsung, sourceUrl: "https://news.samsung.com/global/samsung-unveils-galaxy-s26-series-the-most-intuitive-galaxy-ai-phone-yet" },
  "samsung-galaxy-s25-ultra": { src: "/images/devices/s25-ultra.jpg", width: 1200, height: 600, alt: "Samsung Galaxy S25 Ultra cameras", credit: samsung, sourceUrl: "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion" },
  "samsung-galaxy-s25": { src: "/images/devices/s25-series.jpg", width: 1200, height: 676, alt: "Samsung Galaxy S25 series", credit: samsung, sourceUrl: "https://news.samsung.com/global/samsung-galaxy-s25-series-sets-the-standard-of-ai-phone-as-a-true-ai-companion" },
  "samsung-galaxy-watch-7": { src: "/images/devices/galaxy-watch7.jpg", width: 1200, height: 900, alt: "Samsung Galaxy Watch7 in cream", credit: samsung, sourceUrl: "https://www.samsung.com/us/watches/galaxy-watch7/" },

  "google-pixel-11-pro": { src: "/images/devices/pixel-11-series.jpg", width: 1200, height: 674, alt: "Google Pixel 11 Pro", credit: google, sourceUrl: "https://blog.google/intl/en-au/products/devices-services/the-pixel-11-series-your-most-personal-pixel-yet/" },
  "google-pixel-11-pro-xl": { src: "/images/devices/pixel-11-series.jpg", width: 1200, height: 674, alt: "Google Pixel 11 Pro and Pro XL", credit: google, sourceUrl: "https://blog.google/intl/en-au/products/devices-services/the-pixel-11-series-your-most-personal-pixel-yet/" },
  "google-pixel-11": { src: "/images/devices/pixel-11-hi.jpg", width: 1200, height: 630, alt: "Google Pixel 11", credit: google, sourceUrl: "https://store.google.com/us/product/pixel_11" },
  "google-pixel-9-pro": { src: "/images/devices/pixel-9-series.jpg", width: 1200, height: 674, alt: "Google Pixel 9 and Pixel 9 Pro", credit: google, sourceUrl: "https://blog.google/products/pixel/google-pixel-9-pro-xl/" },
  "google-pixel-9": { src: "/images/devices/pixel-9-series.jpg", width: 1200, height: 674, alt: "Google Pixel 9 and Pixel 9 Pro", credit: google, sourceUrl: "https://blog.google/products/pixel/google-pixel-9-pro-xl/" },

  "oneplus-13": { src: "/images/devices/oneplus-13.jpg", width: 1200, height: 675, alt: "OnePlus 13", credit: "OnePlus", sourceUrl: "https://www.oneplus.com/global/press/press-release/oneplus-launches-new-flagship-series-oneplus-13-and-oneplus-13r" },
  "samsung-galaxy-watch-9": { src: "/images/devices/galaxy-watch-9-ultra-2.jpg", width: 1200, height: 630, alt: "Samsung Galaxy Watch9 and Galaxy Watch Ultra2", credit: samsung, sourceUrl: "https://news.samsung.com/us/samsung-galaxy-watch-ultra2-watch9-health-companion" },
  "samsung-galaxy-watch-ultra-2": { src: "/images/devices/galaxy-watch-9-ultra-2.jpg", width: 1200, height: 630, alt: "Samsung Galaxy Watch Ultra2 and Galaxy Watch9", credit: samsung, sourceUrl: "https://news.samsung.com/us/samsung-galaxy-watch-ultra2-watch9-health-companion" },
  "google-pixel-watch-5": { src: "/images/devices/pixel-watch-5.jpg", width: 1200, height: 630, alt: "Google Pixel Watch 5", credit: google, sourceUrl: "https://blog.google/products-and-platforms/devices/pixel/pixel-watch-5/" },
  "apple-watch-ultra-4": { src: "/images/devices/watch-ultra-4.jpg", width: 1200, height: 630, alt: "Apple Watch Ultra 4", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2026/09/apple-unveils-apple-watch-ultra-4/" },
  "apple-macbook-pro-14-m5": { src: "/images/devices/macbook-pro-14-m5.jpg", width: 1200, height: 630, alt: "Apple MacBook Pro 14-inch with M5", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2025/10/apple-unveils-new-14-inch-macbook-pro-powered-by-the-m5-chip/" },
  "apple-macbook-pro-m5-pro-max": { src: "/images/devices/macbook-pro-m5-pro-max.jpg", width: 1200, height: 630, alt: "Apple MacBook Pro with M5 Pro and M5 Max", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2026/03/apple-introduces-macbook-pro-with-all-new-m5-pro-and-m5-max/" },
  "dell-xps-14-2026": { src: "/images/devices/dell-xps-14-2026.jpg", width: 1200, height: 630, alt: "Dell XPS 14 (2026)", credit: "Dell", sourceUrl: "https://www.dell.com/en-us/blog/this-is-xps-now" },
  "samsung-galaxy-book6-ultra": { src: "/images/devices/galaxy-book6-ultra.jpg", width: 1200, height: 630, alt: "Samsung Galaxy Book6 Ultra", credit: samsung, sourceUrl: "https://news.samsung.com/us/samsungs-powerful-galaxy-book6-series-available-march-11/" },
  "apple-macbook-pro-14-m6": { src: "/images/devices/macbook-pro-14-m6.jpg", width: 1200, height: 630, alt: "Apple MacBook Pro 14-inch with M6", credit: apple, sourceUrl: "https://www.apple.com/newsroom/2026/10/apple-introduces-the-new-14-inch-macbook-pro-with-m6/" },

  "xiaomi-18": { src: "/images/devices/xiaomi-18.jpg", width: 800, height: 800, fit: "contain", alt: "Xiaomi 18 in black, white and icy purple", credit: xiaomi, sourceUrl: "https://www.mi.com/shop/buy/detail?product_id=25971" },
};
