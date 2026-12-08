"use client";

import type { PriceInfo } from "@/lib/currency";
import { useCurrency, useLocalPrice } from "./CurrencyProvider";

/**
 * Price displays that follow the visitor's chosen currency.
 * The server renders rupees (good for Pakistan SEO); the browser switches after loading.
 */

/** Price under device cards: main price, and the other official price underneath. */
export function PriceLine({ info, compact = false }: { info: PriceInfo; compact?: boolean }) {
  const p = useLocalPrice(info);
  if (!p) return null;
  return (
    <div className={compact ? "mt-0.5" : "mt-2"}>
      <p className={`${compact ? "text-xs" : "text-sm"} font-bold text-accent`} title={p.note}>
        {p.text}
        {p.official && p.label === "Price in Pakistan" && !compact && (
          <span className="ml-1.5 inline-block rounded bg-emerald-500 px-1.5 py-0.5 align-middle text-[10px] font-bold uppercase text-white">Official PK</span>
        )}
      </p>
      {p.sub && <p className={`${compact ? "text-[10px]" : "text-xs"} text-muted`}>{p.sub}</p>}
    </div>
  );
}

/**
 * Just the price text, for use inside sentences and small meta lines.
 * `full` adds "Pakistan" before rupee prices and the second price after it,
 * e.g. "Pakistan ≈ Rs 554,000 · US $1,999" or "≈ £1,540 · US $1,999".
 */
export function InlinePrice({ info, prefix = "", full = false }: { info: PriceInfo; prefix?: string; full?: boolean }) {
  const p = useLocalPrice(info);
  if (!p) return null;
  return (
    <span title={p.note}>
      {prefix}
      {full && p.label === "Price in Pakistan" ? "Pakistan " : ""}
      {p.text}
      {full && p.sub ? ` · ${p.sub}` : ""}
    </span>
  );
}

/** Label + value box, as in the summary boxes at the top of a spec page. */
export function PriceStat({ info, fallbackLabel, fallbackValue }: { info: PriceInfo; fallbackLabel: string; fallbackValue: string }) {
  const p = useLocalPrice(info);
  return (
    <>
      <dt className="text-xs text-muted">{p ? p.label : fallbackLabel}</dt>
      <dd className="font-semibold mt-0.5" title={p?.note}>
        {p ? p.text : fallbackValue}
      </dd>
    </>
  );
}

/**
 * Extra table row with the price in the visitor's currency.
 * Only shown when that currency is neither PKR nor USD (those rows already exist).
 */
export function LocalPriceRow({ infos, labelClass, cellClass }: { infos: PriceInfo[]; labelClass: string; cellClass: string }) {
  const code = useCurrency();
  if (code === "PKR" || code === "USD") return null;
  return (
    <tr className="border-b border-border">
      <th scope="row" className={labelClass}>
        Price in {code}
      </th>
      {infos.map((info, i) => (
        <LocalPriceCell key={i} info={info} className={cellClass} />
      ))}
    </tr>
  );
}

function LocalPriceCell({ info, className }: { info: PriceInfo; className: string }) {
  const p = useLocalPrice(info);
  return (
    <td className={className}>
      {p ? (
        <>
          <span className="font-semibold text-accent">{p.text}</span>
          <span className="block text-[11px] text-muted">Converted estimate; local prices may differ</span>
        </>
      ) : (
        "—"
      )}
    </td>
  );
}
