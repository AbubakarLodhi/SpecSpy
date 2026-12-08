"use client";

import Image from "next/image";
import { InlinePrice } from "./currency/Price";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { DeviceOption } from "@/lib/options";

/**
 * Custom searchable dropdown for choosing a device.
 * Keyboard: ↑/↓ to move, Enter to pick, Esc to close, type to search.
 */
export function DevicePicker({
  options,
  value,
  onChange,
  placeholder = "Choose a device…",
  label,
  disabled = false,
  emptyHint,
}: {
  options: DeviceOption[];
  value: string;
  onChange: (slug: string) => void;
  placeholder?: string;
  label: string;
  disabled?: boolean;
  emptyHint?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();

  const selected = options.find((o) => o.slug === value);

  const filtered = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return options.filter((o) => words.every((w) => `${o.label} ${o.categoryLabel}`.toLowerCase().includes(w)));
  }, [options, query]);

  // Group by category while keeping a flat index for keyboard navigation.
  const groups = useMemo(() => {
    const map = new Map<string, DeviceOption[]>();
    for (const o of filtered) map.set(o.categoryLabel, [...(map.get(o.categoryLabel) ?? []), o]);
    return [...map.entries()];
  }, [filtered]);

  const openMenu = () => {
    if (disabled) return;
    setQuery("");
    setActive(Math.max(0, options.findIndex((o) => o.slug === value)));
    setOpen(true);
  };
  const close = () => setOpen(false);
  const pick = (slug: string) => {
    onChange(slug);
    close();
  };

  // Focus the search box when opening; close on outside click.
  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the highlighted option in view.
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openMenu();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[active]) pick(filtered[active].slug);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  let index = -1;

  return (
    <div ref={rootRef} className="relative" onKeyDown={onKeyDown}>
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-haspopup="listbox"
        disabled={disabled}
        onClick={() => (open ? close() : openMenu())}
        className={`group flex w-full items-center gap-3 rounded-md border bg-white px-3 py-2 text-left text-sm transition
          ${open ? "border-accent ring-4 ring-accent/15" : "border-border hover:border-gray-300"}
          disabled:cursor-not-allowed disabled:opacity-50`}
      >
        <span className="relative grid shrink-0 place-items-center w-9 h-9 overflow-hidden rounded bg-chip">
          {selected?.image ? (
            <Image src={selected.image} alt="" fill sizes="36px" className="object-cover" />
          ) : (
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <rect x="7" y="2.5" width="10" height="19" rx="2" />
            </svg>
          )}
        </span>
        <span className="min-w-0 flex-1">
          {selected ? (
            <>
              <span className="block truncate font-semibold">{selected.label}</span>
              <span className="block truncate text-xs text-muted">{selected.categoryLabel}<InlinePrice info={selected.price} prefix=" · " /></span>
            </>
          ) : (
            <span className="text-muted">{disabled && emptyHint ? emptyHint : placeholder}</span>
          )}
        </span>
        <svg
          viewBox="0 0 24 24"
          className={`w-4 h-4 shrink-0 text-muted transition-transform duration-200 ${open ? "rotate-180 text-accent" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="picker-pop absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-lg border border-border bg-white shadow-2xl">
          <div className="border-b border-border p-2">
            <div className="flex items-center gap-2 rounded-md bg-chip px-2.5">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                placeholder="Search devices…"
                aria-label="Search devices"
                aria-controls={`${id}-list`}
                aria-activedescendant={filtered[active] ? `${id}-${filtered[active].slug}` : undefined}
                className="w-full bg-transparent py-2 text-sm outline-none"
              />
            </div>
          </div>
          <ul ref={listRef} id={`${id}-list`} role="listbox" aria-label={label} className="max-h-80 overflow-y-auto overscroll-contain py-1">
            {groups.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted">No devices match “{query}”</li>}
            {groups.map(([group, items]) => (
              <li key={group} role="presentation">
                <p className="sticky top-0 z-10 bg-white/95 px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-accent backdrop-blur">
                  {group}
                </p>
                <ul role="presentation">
                  {items.map((o) => {
                    index += 1;
                    const i = index;
                    const isActive = i === active;
                    const isSelected = o.slug === value;
                    return (
                      <li
                        key={o.slug}
                        id={`${id}-${o.slug}`}
                        role="option"
                        aria-selected={isSelected}
                        data-index={i}
                        onPointerMove={() => setActive(i)}
                        onClick={() => pick(o.slug)}
                        className={`mx-1 flex cursor-pointer items-center gap-3 rounded-md px-2 py-1.5 transition-colors ${isActive ? "bg-accent-soft" : ""}`}
                      >
                        <span className="relative shrink-0 w-10 h-10 overflow-hidden rounded bg-chip">
                          {o.image && <Image src={o.image} alt="" fill sizes="40px" className="object-cover" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className={`block truncate text-sm ${isSelected ? "font-bold text-accent" : "font-medium"}`}>{o.label}</span>
                          <span className="block text-xs text-muted"><InlinePrice info={o.price} /></span>
                        </span>
                        {isSelected && (
                          <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                            <path d="M5 12l5 5 9-10" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
