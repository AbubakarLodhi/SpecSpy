"use client";

import { useEffect, useState } from "react";

/** Live countdown to an ISO date. Renders nothing until mounted (avoids hydration mismatch). */
export function Countdown({ to }: { to: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- start the clock after mount
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (now === null) return <span className="text-muted">…</span>;
  const diff = new Date(to).getTime() - now;
  if (diff <= 0) return <span className="font-semibold text-accent">Launched</span>;

  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor((diff / 3_600_000) % 24);
  const m = Math.floor((diff / 60_000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return (
    <span className="font-mono tabular-nums font-semibold">
      {d}d {h}h {m}m {s}s
    </span>
  );
}
