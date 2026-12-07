import type { Metadata } from "next";
import Link from "next/link";
import { leaks } from "@/data/leaks";
import { allDevices } from "@/lib/devices";
import { formatDate } from "@/lib/site";
import { DeviceCard } from "@/components/DeviceCard";
import { Countdown } from "@/components/Countdown";
import { Badge, Icons, Kicker, Panel, SectionTitle } from "@/components/Cover";
import { PageHeader, Stats } from "@/components/PageHeader";
import { LeaderboardAd, RectangleAd } from "@/components/ads/AdBanner";
import { NativeAd } from "@/components/ads/NativeAd";

export const metadata: Metadata = {
  title: "Leaks, Rumors & Upcoming Launches",
  description:
    "Every leak and rumor about upcoming phones, laptops and smartwatches in one place, with expected release dates and launch countdowns.",
  alternates: { canonical: "/leaks" },
};

export default function LeaksIndex() {
  const upcoming = allDevices().filter((d) => d.status !== "released");
  const recent = allDevices().filter((d) => d.status === "released").slice(0, 4);
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 space-y-6">
      <PageHeader
        crumbs={[{ name: "Leaks", href: "/leaks" }]}
        kicker="Rumor tracker"
        title="Leaks & upcoming launches"
        description="Each tracker collects every credible leak about one device, rated from rumor to confirmed, and links the original source."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Stats items={[["active trackers", leaks.length], ["upcoming devices", upcoming.length]]} />
          <span className="flex items-center gap-2 text-xs text-muted">
            <Badge tone="green">Confirmed</Badge>
            <Badge tone="amber">Likely</Badge>
            <Badge tone="dark">Rumor</Badge>
          </span>
        </div>
      </PageHeader>

      <LeaderboardAd className="my-0" />

      {leaks.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {leaks.map((l) => (
            <Link key={l.slug} href={`/leaks/${l.slug}`} data-reveal="" className="lift group block rounded-lg bg-surface p-5 shadow-sm">
              <Kicker>{l.brand}</Kicker>
              <h2 className="mt-1 text-lg font-bold group-hover:text-accent transition-colors">{l.name}</h2>
              <p className="mt-1 text-sm text-muted line-clamp-3">{l.summary}</p>
              <p className="mt-3 text-sm">
                {l.expectedDateIsExact ? <Countdown to={l.expectedDate} /> : <>Expected: <b>{l.expectedDate}</b></>}
              </p>
              <p className="mt-1 text-xs text-muted">Updated {formatDate(l.updatedAt)} · {l.timeline.length} leaks tracked</p>
            </Link>
          ))}
        </div>
      ) : (
        <Panel>
          <div className="flex flex-col items-center py-6 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-accent">{Icons.fire}</span>
            <p className="mt-3 font-heading text-lg font-bold">No active leak trackers right now</p>
            <p className="mt-1 max-w-md text-muted">
              The next wave of leaks is coming soon. Until then, check out the devices that just launched.
            </p>
          </div>
        </Panel>
      )}

      {upcoming.length > 0 && (
        <Panel>
          <SectionTitle icon={Icons.star}>Upcoming devices</SectionTitle>
          <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
            {upcoming.map((d) => <DeviceCard key={d.slug} device={d} />)}
          </div>
        </Panel>
      )}

      <Panel>
        <SectionTitle icon={Icons.bolt} href="/phones">Just launched</SectionTitle>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {recent.map((d) => <DeviceCard key={d.slug} device={d} />)}
        </div>
      </Panel>
      <RectangleAd />
      <NativeAd />
    </div>
  );
}
