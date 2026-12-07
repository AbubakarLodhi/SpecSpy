import Link from "next/link";
import { allDevices } from "@/lib/devices";
import { DeviceRow } from "@/components/DeviceCard";

export default function NotFound() {
  const latest = allDevices().slice(0, 4);
  return (
    <div className="mx-auto max-w-2xl px-4 py-14">
      <div className="enter rounded-lg bg-surface p-8 text-center shadow-sm">
        <p className="font-heading text-7xl font-extrabold text-accent">404</p>
        <h1 className="mt-2 text-2xl font-bold">This page went off the radar</h1>
        <p className="mt-2 text-muted">The device or article you&apos;re looking for doesn&apos;t exist, or it moved.</p>
        <form action="/search" className="mx-auto mt-6 flex max-w-md" role="search">
          <input
            name="q"
            type="search"
            placeholder="Search for a device…"
            aria-label="Search"
            className="min-w-0 flex-1 rounded-l-md border border-r-0 border-border bg-chip/60 px-3 py-2.5 text-sm outline-none focus:border-accent focus:bg-white"
          />
          <button type="submit" className="btn rounded-r-md bg-accent px-4 text-sm font-semibold text-white">Search</button>
        </form>
        <Link href="/" className="arrow-link mt-4 inline-block text-sm font-semibold text-accent">
          Back to home <span aria-hidden>→</span>
        </Link>
      </div>
      <div className="mt-6 rounded-lg bg-surface p-5 shadow-sm">
        <p className="mb-3 text-sm font-bold uppercase tracking-wide">Latest devices</p>
        <div className="divide-y divide-border">
          {latest.map((d) => <DeviceRow key={d.slug} device={d} />)}
        </div>
      </div>
    </div>
  );
}
