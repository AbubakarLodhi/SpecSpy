"use client";

/**
 * Adsterra banner slots.
 *
 * Keys and the script address are set in src/config/ads.ts.
 * Each banner loads inside its own small iframe served from our own domain
 * (public/ad-banner.html), because Adsterra's banner code uses one global
 * `atOptions` variable and breaks when two banners share a page, and so the
 * ad network sees specspy.live as the site.
 *
 * Slots near the top of the page pass `eager` so they start loading immediately;
 * the rest load lazily as the reader scrolls toward them.
 *
 * If Adsterra returns no ad within 10 seconds, the slot collapses so the page
 * never shows an empty gap. Slots hidden by CSS on the current screen size
 * never load (loading="lazy" + display:none), so they cost nothing.
 *
 * With no key set: a grey placeholder shows in development, nothing in production.
 */

import { useEffect, useRef, useState } from "react";
import { adsConfig } from "@/config/ads";

const keys = adsConfig.banners;
const scriptBase = adsConfig.bannerScriptBase;
const isDev = process.env.NODE_ENV !== "production";

export type AdSize = keyof typeof keys;

/** One banner of a fixed size. `className` goes on the wrapper (spacing, responsive visibility). */
export function AdSlot({ size, className = "", eager = false }: { size: AdSize; className?: string; eager?: boolean }) {
  const [w, h] = size.split("x").map(Number);
  const key = keys[size];
  const frame = useRef<HTMLIFrameElement>(null);
  const [empty, setEmpty] = useState(false);

  // Visible top-of-page slots start loading right away. Hidden size variants
  // (display:none on this screen) stay lazy, so they never load.
  useEffect(() => {
    const el = frame.current;
    if (eager && el && el.getClientRects().length > 0) el.loading = "eager";
  }, [eager]);

  useEffect(() => {
    if (!key) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      if (e.data?.type === "specspy-ad" && e.data.filled === false) setEmpty(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [key]);

  if (!key) {
    if (!isDev) return null;
    return (
      <div className={`justify-center ${className || "flex"}`}>
        <div
          className="grid place-items-center rounded-lg border border-dashed border-border text-xs text-muted"
          style={{ width: w, height: h, maxWidth: "100%" }}
        >
          Ad · {size}
        </div>
      </div>
    );
  }
  if (empty) return null;

  const src = `/ad-banner.html?${new URLSearchParams({ k: key, w: String(w), h: String(h), b: scriptBase })}`;
  return (
    <div className={`justify-center ${className || "flex"}`} aria-label="Advertisement">
      <iframe
        ref={frame}
        title="Advertisement"
        src={src}
        width={w}
        height={h}
        loading="lazy"
        scrolling="no"
        className="block border-0 shrink-0"
      />
    </div>
  );
}

/** Wide banner: 728×90 on tablets and up, 468×60 on large phones, 320×50 on phones. */
export function LeaderboardAd({ className = "my-6", eager = false }: { className?: string; eager?: boolean }) {
  return (
    <>
      <AdSlot size="728x90" className={`hidden md:flex ${className}`} eager={eager} />
      <AdSlot size="468x60" className={`hidden sm:flex md:hidden ${className}`} eager={eager} />
      <AdSlot size="320x50" className={`flex sm:hidden ${className}`} eager={eager} />
    </>
  );
}

/** 300×250 box, good inside articles and sidebars. */
export function RectangleAd({ className = "my-6", eager = false }: { className?: string; eager?: boolean }) {
  return <AdSlot size="300x250" className={`flex ${className}`} eager={eager} />;
}

/**
 * Ad between content sections: 728×90 on desktop, 300×250 on phones
 * (the box earns more on mobile and fits the screen width).
 */
export function InContentAd({ className = "my-6" }: { className?: string }) {
  return (
    <>
      <AdSlot size="728x90" className={`hidden md:flex ${className}`} />
      <AdSlot size="300x250" className={`flex md:hidden ${className}`} />
    </>
  );
}

/**
 * Tall sidebar banner (160×600, or 160×300 with `short`), desktop only.
 * It sticks while the reader scrolls; place it last in a sidebar whose
 * <aside> stretches to the full height of the row (lg:self-stretch).
 */
export function SkyscraperAd({ short = false }: { short?: boolean }) {
  return <AdSlot size={short ? "160x300" : "160x600"} className="hidden lg:flex lg:sticky lg:top-16" />;
}
