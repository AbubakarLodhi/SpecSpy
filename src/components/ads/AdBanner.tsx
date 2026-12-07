/**
 * Adsterra banner slots.
 *
 * In Adsterra, create a "Banner" ad unit for each size and copy its key
 * (the long hex string in `'key' : '...'`) into .env.local, e.g.
 *   NEXT_PUBLIC_ADSTERRA_BANNER_728X90=abc123...
 *
 * Each banner is rendered inside its own small iframe, because Adsterra's
 * banner code uses one global `atOptions` variable and breaks when two
 * different banners load on the same page.
 *
 * With no key set: a grey placeholder shows in development, nothing in production.
 */

const keys: Record<string, string | undefined> = {
  "728x90": process.env.NEXT_PUBLIC_ADSTERRA_BANNER_728X90,
  "300x250": process.env.NEXT_PUBLIC_ADSTERRA_BANNER_300X250,
  "320x50": process.env.NEXT_PUBLIC_ADSTERRA_BANNER_320X50,
  "160x600": process.env.NEXT_PUBLIC_ADSTERRA_BANNER_160X600,
};
const host = process.env.NEXT_PUBLIC_ADSTERRA_BANNER_HOST ?? "www.highperformanceformat.com";
const isDev = process.env.NODE_ENV !== "production";

type Size = keyof typeof keys & string;

function Banner({ size, className = "" }: { size: Size; className?: string }) {
  const [w, h] = size.split("x").map(Number);
  const key = keys[size];
  if (!key) {
    if (!isDev) return null;
    return (
      <div
        className={`grid place-items-center rounded-lg border border-dashed border-border text-xs text-muted ${className}`}
        style={{ width: w, height: h, maxWidth: "100%" }}
      >
        Ad · {size}
      </div>
    );
  }
  const doc = `<!doctype html><html><head><style>html,body{margin:0;padding:0;overflow:hidden}</style></head><body>
<script>atOptions={'key':'${key}','format':'iframe','height':${h},'width':${w},'params':{}};</script>
<script src="https://${host}/${key}/invoke.js"></script></body></html>`;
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

/** Wide banner: 728×90 on desktop, 320×50 on mobile. */
export function LeaderboardAd({ className = "" }: { className?: string }) {
  return (
    <div className={`flex justify-center my-6 ${className}`} aria-label="Advertisement">
      <Banner size="728x90" className="hidden md:block" />
      <Banner size="320x50" className="md:hidden" />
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

/** Tall sidebar banner, desktop only. */
export function SkyscraperAd() {
  return (
    <div className="hidden xl:flex justify-center sticky top-20" aria-label="Advertisement">
      <Banner size="160x600" />
    </div>
  );
}
