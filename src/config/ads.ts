/**
 * Adsterra ad units for specspy.live.
 *
 * These values come from the "Get code" of each unit in the Adsterra dashboard.
 * They are public (they appear in every page's HTML), so they live in the code.
 * Any NEXT_PUBLIC_ADSTERRA_* environment variable set in Vercel overrides the value here.
 * Set a value to "" to switch that unit off.
 */
const env = (value: string | undefined, fallback: string) => value ?? fallback;

export const adsConfig = {
  /** Google AdSense publisher ID (also in public/ads.txt). Empty = AdSense off. */
  adsenseClient: env(process.env.NEXT_PUBLIC_ADSENSE_CLIENT, "ca-pub-1667330780315419"),

  /** Banner units: the 'key' from each banner's atOptions. */
  banners: {
    "728x90": env(process.env.NEXT_PUBLIC_ADSTERRA_BANNER_728X90, "e624a02e283810e7317291cf059a614e"),
    "468x60": env(process.env.NEXT_PUBLIC_ADSTERRA_BANNER_468X60, "90a29505ca33247a25f3342fa4229cab"),
    "320x50": env(process.env.NEXT_PUBLIC_ADSTERRA_BANNER_320X50, "645766390eedd102d0dcede5db7006d6"),
    "300x250": env(process.env.NEXT_PUBLIC_ADSTERRA_BANNER_300X250, "452af1b5da4cc93ff510cc7f0e6d593b"),
    "160x600": env(process.env.NEXT_PUBLIC_ADSTERRA_BANNER_160X600, "d966fea00bf331d47f75909c044d0c89"),
    "160x300": env(process.env.NEXT_PUBLIC_ADSTERRA_BANNER_160X300, "872feaf3ff4c8638853dfab1a50f35f6"),
  },
  /** Everything before the key in the banner's <script src="...">. */
  bannerScriptBase: env(process.env.NEXT_PUBLIC_ADSTERRA_BANNER_SCRIPT_BASE, "https://bauval.org/22/"),

  /** Native banner: the script src, and the id of its <div id="container-...">. */
  nativeSrc: env(process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_SRC, "https://bauval.org/21/db8a81aa1d956f8a9dd1fe7a394d3f45"),
  nativeContainer: env(process.env.NEXT_PUBLIC_ADSTERRA_NATIVE_CONTAINER, "container-db8a81aa1d956f8a9dd1fe7a394d3f45"),

  /** Social Bar: the script src from its code. Empty = off. */
  socialBarSrc: env(process.env.NEXT_PUBLIC_ADSTERRA_SOCIALBAR_SRC, ""),

  /**
   * Other site-wide Adsterra scripts (Social Bar / Popunder codes), loaded on every page
   * after it becomes interactive. Remove a line to switch that unit off.
   */
  siteScripts: [
    // Popunder and Social Bar switched off on 2026-12-20 while AdSense reviews the site.
    // "https://abscloud.org/1/9c78ad6e212206334280fab55473aa19",
    // "https://bauval.org/14/5e753ea8a3a45329a700e9936b5c63df",
  ] as string[],
};
