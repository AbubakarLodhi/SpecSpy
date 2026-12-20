"use client";

import { useEffect, useRef, useState } from "react";
import { adsConfig } from "@/config/ads";

/**
 * Adsterra "Native Banner". Its code looks like:
 *   <script async data-cfasync="false" src="https://.../<id>"></script>
 *   <div id="container-<id>"></div>
 * The script URL and div id are set in src/config/ads.ts. Use it once per page.
 * If no ad appears within 10 seconds, the block collapses so no empty space is left.
 */
const src = adsConfig.nativeSrc;
const containerId = adsConfig.nativeContainer;
const isDev = process.env.NODE_ENV !== "production";

export function NativeAd() {
  const ref = useRef<HTMLDivElement>(null);
  const [empty, setEmpty] = useState(false);

  useEffect(() => {
    if (!src || !containerId || !ref.current) return;
    const holder = ref.current;
    const container = document.createElement("div");
    container.id = containerId;
    const script = document.createElement("script");
    script.async = true;
    script.dataset.cfasync = "false";
    script.src = src;
    holder.append(script, container);
    const timer = window.setTimeout(() => {
      if (!container.childElementCount) setEmpty(true);
    }, 10000);
    return () => {
      window.clearTimeout(timer);
      holder.replaceChildren();
    };
  }, []);

  if (!src || !containerId) {
    if (!isDev) return null;
    return (
      <div className="my-8 grid place-items-center h-32 rounded-md border border-dashed border-border text-xs text-muted">
        Ad · Native banner
      </div>
    );
  }
  return (
    <aside className={empty ? "hidden" : "my-8"} aria-label="Sponsored">
      <p className="text-[11px] uppercase tracking-wide text-muted mb-1">Advertisement</p>
      <div ref={ref} />
    </aside>
  );
}
