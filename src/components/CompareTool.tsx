"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { DeviceOption } from "@/lib/options";
import { DevicePicker } from "./DevicePicker";

/** Pick two devices and jump to their comparison page. */
export function CompareTool({ options, initialA = "" }: { options: DeviceOption[]; initialA?: string }) {
  const router = useRouter();
  const [a, setA] = useState(initialA);
  const [b, setB] = useState("");

  const catA = options.find((o) => o.slug === a)?.category;
  // Only devices of the same kind can be compared (phone vs phone, etc.).
  const optionsB = options.filter((o) => o.slug !== a && (!catA || o.category === catA));
  const ready = Boolean(a && b && a !== b);

  const go = () => {
    if (!ready) return;
    const [x, y] = [a, b].sort();
    router.push(`/compare/${x}-vs-${y}`);
  };

  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto] items-center">
      <DevicePicker
        label="First device"
        options={options}
        value={a}
        onChange={(v) => {
          setA(v);
          const newCat = options.find((o) => o.slug === v)?.category;
          if (options.find((o) => o.slug === b)?.category !== newCat || v === b) setB("");
        }}
      />
      <span className="mx-auto grid place-items-center w-9 h-9 rounded-full bg-navy text-white text-[11px] font-extrabold">VS</span>
      <DevicePicker
        label="Second device"
        options={optionsB}
        value={b}
        onChange={setB}
        placeholder="Choose another…"
        disabled={!a}
        emptyHint="Pick the first device"
      />
      <button
        type="button"
        onClick={go}
        disabled={!ready}
        className="btn h-[54px] rounded-md bg-accent px-6 text-sm font-semibold text-white disabled:opacity-40 disabled:hover:shadow-none disabled:hover:translate-y-0"
      >
        Compare
      </button>
    </div>
  );
}
