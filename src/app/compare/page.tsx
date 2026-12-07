import type { Metadata } from "next";
import Link from "next/link";
import { allComparisons, categories, devicesIn, fullName } from "@/lib/devices";
import { deviceOptions } from "@/lib/options";
import { CompareTool } from "@/components/CompareTool";
import { CompareCard } from "@/components/CompareCard";
import { Icons, Panel, SectionTitle } from "@/components/Cover";
import { PageHeader, Stats } from "@/components/PageHeader";
import { LeaderboardAd, RectangleAd } from "@/components/ads/AdBanner";
import { NativeAd } from "@/components/ads/NativeAd";

export const metadata: Metadata = {
  title: "Compare Phones, Laptops & Smartwatches Side by Side",
  description:
    "Compare any two phones, laptops or smartwatches side by side: display, chip, camera, battery, charging and price in Pakistan.",
  alternates: { canonical: "/compare" },
};

const SHOWN = 12;

export default function CompareIndex() {
  const pairs = allComparisons();
  const newest = new Set(devicesIn("phones").slice(0, 6).map((d) => d.slug));
  const featured = pairs.filter((p) => newest.has(p.a.slug) && newest.has(p.b.slug)).slice(0, 6);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 space-y-6">
      <PageHeader
        crumbs={[{ name: "Compare", href: "/compare" }]}
        kicker="Side-by-side"
        title="Compare devices"
        description="Pick any two devices to see every spec side by side, with a quick verdict and prices in Pakistan."
      >
        <div className="relative z-20 rounded-lg border border-border bg-background/60 p-3 sm:p-4">
          <CompareTool options={deviceOptions()} />
        </div>
        <div className="mt-4">
          <Stats items={[["comparisons", pairs.length], ["devices", deviceOptions().length], ["categories", categories.length]]} />
        </div>
      </PageHeader>

      <Panel>
        <SectionTitle icon={Icons.fire}>Popular right now</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <CompareCard key={p.slug} a={p.a} b={p.b} slug={p.slug} />)}
        </div>
      </Panel>

      <LeaderboardAd className="my-0" />

      {categories.map((c) => {
        const list = pairs.filter((p) => p.a.category === c.id);
        if (!list.length) return null;
        const link = (p: (typeof list)[number]) => (
          <li key={p.slug}>
            <Link
              href={`/compare/${p.slug}`}
              className="group flex items-center gap-2 rounded-md border border-border px-3 py-2.5 text-sm transition hover:border-accent hover:bg-accent-soft/40"
            >
              <span className="min-w-0 flex-1 truncate">
                <span className="font-medium group-hover:text-accent">{fullName(p.a)}</span>
                <span className="mx-1.5 text-[10px] font-bold text-accent">VS</span>
                <span className="font-medium group-hover:text-accent">{fullName(p.b)}</span>
              </span>
              <span aria-hidden className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent">›</span>
            </Link>
          </li>
        );
        return (
          <Panel key={c.id}>
            <SectionTitle icon={Icons.compare}>
              {c.label} comparisons <span className="ml-1 text-xs font-medium normal-case text-muted">({list.length})</span>
            </SectionTitle>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{list.slice(0, SHOWN).map(link)}</ul>
            {list.length > SHOWN && (
              <details className="group mt-3">
                <summary className="btn inline-flex cursor-pointer list-none items-center gap-1.5 rounded-md bg-chip px-4 py-2 text-sm font-semibold hover:bg-accent hover:text-white">
                  <span className="group-open:hidden">Show all {list.length}</span>
                  <span className="hidden group-open:inline">Show fewer</span>
                  <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
                </summary>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{list.slice(SHOWN).map(link)}</ul>
              </details>
            )}
          </Panel>
        );
      })}
      <RectangleAd />
      <NativeAd />
    </div>
  );
}
