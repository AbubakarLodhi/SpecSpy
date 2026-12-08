"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { PriceInfo } from "@/lib/currency";
import { InlinePrice } from "@/components/currency/Price";

export type SearchItem = { title: string; href: string; kind: string; text: string; image?: string; meta?: string; price?: PriceInfo };

const kindStyle: Record<string, string> = {
  Specs: "bg-accent text-white",
  Compare: "bg-navy text-white",
  Article: "bg-blue-500 text-white",
  Guide: "bg-emerald-500 text-white",
  Leaks: "bg-amber-500 text-white",
};

const suggestions = ["iPhone 18", "Galaxy S26", "Pixel 11", "MacBook", "Watch", "vs"];

export function SearchClient({ items }: { items: SearchItem[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get("q") ?? "");

  const update = (v: string) => {
    setQ(v);
    router.replace(v ? `/search?q=${encodeURIComponent(v)}` : "/search", { scroll: false });
  };

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return items.filter((it) => {
      const hay = `${it.title} ${it.text}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [q, items]);

  return (
    <div>
      <div className="flex items-center gap-3 rounded-lg border-2 border-transparent bg-surface px-4 shadow-sm transition focus-within:border-accent">
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
        </svg>
        <input
          autoFocus
          type="search"
          value={q}
          onChange={(e) => update(e.target.value)}
          placeholder="Search phones, laptops, watches, comparisons…"
          aria-label="Search"
          className="w-full bg-transparent py-4 text-lg outline-none"
        />
      </div>

      {!q && (
        <div className="mt-5">
          <p className="text-sm text-muted">Popular searches</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button key={s} type="button" onClick={() => update(s)} className="btn rounded-full bg-surface px-4 py-1.5 text-sm font-medium shadow-sm hover:bg-accent hover:text-white">
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {q && (
        <p className="mt-5 text-sm text-muted">
          {results.length} result{results.length === 1 ? "" : "s"} for <b className="text-heading">“{q}”</b>
        </p>
      )}

      {q && results.length === 0 && (
        <div className="mt-4 rounded-lg bg-surface p-8 text-center shadow-sm">
          <p className="font-heading font-bold">Nothing found</p>
          <p className="mt-1 text-sm text-muted">Try a brand or model name, like “Pixel” or “S26”.</p>
        </div>
      )}

      <ul className="mt-3 space-y-2">
        {results.slice(0, 50).map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="lift group flex items-center gap-3 rounded-lg bg-surface p-2.5 pr-4 shadow-sm">
              <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-md bg-chip">
                {r.image && <Image src={r.image} alt="" fill sizes="64px" className="object-cover" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-semibold group-hover:text-accent transition-colors">{r.title}</span>
                {(r.meta || r.price) && (
                  <span className="block truncate text-xs text-muted">
                    {r.meta}
                    {r.price && <InlinePrice info={r.price} prefix={r.meta ? " · " : ""} />}
                  </span>
                )}
              </span>
              <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${kindStyle[r.kind] ?? "bg-chip"}`}>{r.kind}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
