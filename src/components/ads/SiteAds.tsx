"use client";

import { useState } from "react";
import { AdSlot } from "./AdBanner";

/**
 * Ads that appear on every page, mounted once in the root layout:
 * - Side rails: 160×600 banners fixed in the empty margins left and right of the
 *   content, only on screens wide enough that they never overlap it (≥ 1680px).
 * - Mobile anchor: a 320×50 banner stuck to the bottom of the screen on phones,
 *   with a close button. A spacer of the same height keeps it from covering the footer.
 */
export function SideRailAds() {
  return (
    <>
      <AdSlot size="160x600" className="hidden min-[1680px]:flex fixed left-4 top-36 z-30" eager />
      <AdSlot size="160x600" className="hidden min-[1680px]:flex fixed right-4 top-36 z-30" eager />
    </>
  );
}

export function MobileAnchorAd() {
  const [closed, setClosed] = useState(false);
  if (closed) return null;
  return (
    // Hides itself (bar and spacer) when the ad slot collapsed because no ad was returned.
    <div className="md:hidden [&:not(:has(iframe,.border-dashed))]:hidden">
      <div className="h-[58px]" aria-hidden />
      <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center border-t border-border bg-white/95 py-1 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] backdrop-blur">
        <AdSlot size="320x50" className="flex" eager />
        <button
          type="button"
          onClick={() => setClosed(true)}
          aria-label="Close ad"
          className="absolute -top-6 right-2 grid h-6 w-6 place-items-center rounded-t-md border border-b-0 border-border bg-white text-xs text-muted"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
