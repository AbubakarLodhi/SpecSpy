"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { currencies, currencyByCode } from "@/lib/currency";
import { setCurrency, useCurrency, useRates } from "./CurrencyProvider";

/** Header button + searchable menu for choosing the price currency. */
export function CurrencySwitcher() {
  const code = useCurrency();
  const rates = useRates();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const current = currencyByCode[code];

  const list = useMemo(() => {
    const words = q.toLowerCase().trim();
    return currencies.filter(
      (c) => rates.perUsd[c.code] && (!words || `${c.code} ${c.name}`.toLowerCase().includes(words)),
    );
  }, [q, rates]);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const choose = (c: string) => {
    setCurrency(c);
    setOpen(false);
    setQ("");
  };

  return (
    <div ref={root} className="relative shrink-0">
      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          setActive(0);
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Prices in ${current?.name ?? code}. Change currency`}
        className="flex h-9 items-center gap-1.5 rounded-md border border-border bg-white px-2 text-sm font-semibold transition hover:border-accent"
        title={`Prices in ${code}`}
      >
        <span aria-hidden className="text-base leading-none">{current?.flag}</span>
        <span className="hidden sm:inline">{code}</span>
        <svg viewBox="0 0 20 20" className={`hidden sm:block h-3.5 w-3.5 text-muted transition-transform ${open ? "rotate-180" : ""}`} fill="currentColor" aria-hidden>
          <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" />
        </svg>
      </button>

      {open && (
        <div className="picker-pop absolute right-0 top-full z-50 mt-2 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-border bg-white shadow-xl">
          <div className="border-b border-border p-2">
            <input
              ref={input}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") setOpen(false);
                else if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActive((a) => Math.min(a + 1, list.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((a) => Math.max(a - 1, 0));
                } else if (e.key === "Enter" && list[active]) choose(list[active].code);
              }}
              placeholder="Search currency…"
              aria-label="Search currency"
              className="w-full rounded-md bg-chip/70 px-3 py-2 text-sm outline-none focus:bg-white focus:ring-2 focus:ring-accent/40"
            />
          </div>
          <ul role="listbox" aria-label="Currency" className="max-h-72 overflow-y-auto py-1">
            {list.map((c, i) => (
              <li key={c.code} role="option" aria-selected={c.code === code}>
                <button
                  type="button"
                  onClick={() => choose(c.code)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm ${i === active ? "bg-chip" : ""}`}
                >
                  <span aria-hidden className="text-lg leading-none">{c.flag}</span>
                  <span className="w-10 font-semibold">{c.code}</span>
                  <span className="flex-1 truncate text-muted">{c.name}</span>
                  {c.code === code && <span className="font-bold text-accent" aria-hidden>✓</span>}
                </button>
              </li>
            ))}
            {!list.length && <li className="px-3 py-4 text-center text-sm text-muted">No currency found</li>}
          </ul>
          <p className="border-t border-border bg-chip/40 px-3 py-2 text-[11px] leading-snug text-muted">
            Rupee and US prices are official where marked. Other currencies are converted from the US launch price at {rates.date} exchange rates.
          </p>
        </div>
      )}
    </div>
  );
}
