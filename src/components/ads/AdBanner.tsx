/**
 * Adsterra banner slots.
 *
 * Keys and the script address are set in src/config/ads.ts.
 * Adsterra's banner code loads `<script src="https://bauval.org/22/<key>">`.
 *
 * Each banner is rendered inside its own small iframe, because Adsterra's
 * banner code uses one global `atOptions` variable and breaks when two
 * different banners load on the same page.
 *
 * With no key set: a grey placeholder shows in development, nothing in production.
 */

import { adsConfig } from "@/config/ads";

const keys = adsConfig.banners;
const scriptBase = adsConfig.bannerScriptBase;
const isDev = process.env.NODE_ENV !== "production";

type Size = keyof typeof keys;

function Banner({ size, className = "" }: { size: Size; className?: string }) {
  const [w, h] = size.split("x").map(Number);
  const key = keys[size];
  if (!key) {
    if (!isDev) return null;
    return (
      <div
        className={`place-items-center rounded-lg border border-dashed border-border text-xs text-muted ${className || "grid"}`}
        style={{ width: w, height: h, maxWidth: "100%" }}
      >
        Ad · {size}
      </div>
    );
  }
  const doc = `<!doctype html><html><head><style>html,body{margin:0;padding:0;overflow:hidden}</style></head><body>
<script>atOptions={'key':'${key}','format':'iframe','height':${h},'width':${w},'params':{}};</script>
<script data-cfasync="false" src="${scriptBase}${key}"></script></body></html>`;
  return (
    <iframe
      title="Advertisement"
      srcDoc={doc}
      width={w}
      height={h}
      loading="lazy"
      scrolling="no"
      className={`border-0 ${className}`}
      style={{ maxWidth: "100%" }}
    />
  );
}

/** Wide banner: 728×90 on tablets and up, 468×60 on large phones, 320×50 on phones. */
export function LeaderboardAd({ className = "" }: { className?: string }) {
  return (
    <div className={`flex justify-center my-6 ${className}`} aria-label="Advertisement">
      <Banner size="728x90" className="hidden md:block" />
      <Banner size="468x60" className="hidden sm:block md:hidden" />
      <Banner size="320x50" className="block sm:hidden" />
    </div>
  );
}

/** 300×250 box, good inside articles and sidebars. */
export function RectangleAd({ className = "" }: { className?: string }) {
  return (
    <div className={`flex justify-center my-6 ${className}`} aria-label="Advertisement">
      <Banner size="300x250" />
    </div>
  );
}

/**
 * Tall sidebar banner (160×600, or 160×300 with `short`), desktop only.
 * It sticks while the reader scrolls; place it last in a sidebar whose
 * <aside> stretches to the full height of the row (lg:self-stretch).
 */
export function SkyscraperAd({ short = false }: { short?: boolean }) {
  return (
    <div className="hidden lg:flex justify-center lg:sticky lg:top-16" aria-label="Advertisement">
      <Banner size={short ? "160x300" : "160x600"} />
    </div>
  );
}
