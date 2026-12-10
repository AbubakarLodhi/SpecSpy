import type { Metadata } from "next";
import { clip, fitTitle } from "@/lib/seo";
import type { Category } from "@/data/types";
import { categoryInfo, devicesIn } from "@/lib/devices";
import { DeviceCard } from "./DeviceCard";
import { PageHeader, Stats } from "./PageHeader";
import { Fragment } from "react";
import { InContentAd, LeaderboardAd, RectangleAd } from "./ads/AdBanner";
import { NativeAd } from "./ads/NativeAd";

const intro: Record<Category, string> = {
  phones:
    "Full specifications and prices in Pakistan for the latest smartphones from Apple, Samsung, Google, OnePlus and more: display, chipset, cameras, battery and release date.",
  laptops: "Specs and prices in Pakistan for the newest laptops from Apple, Dell, Samsung and more: processor, memory, display, battery life, weight and launch price.",
  watches: "Smartwatch specs and prices in Pakistan for Apple Watch, Galaxy Watch, Pixel Watch and more: display, chip, health sensors, battery life and price.",
};

export function categoryMetadata(id: Category): Metadata {
  const c = categoryInfo(id);
  return {
    title: fitTitle(`Latest ${c.label}: Prices in Pakistan & Full Specs`, `Latest ${c.label}: Prices in Pakistan & Specs`),
    description: clip(intro[id]),
    alternates: { canonical: c.path },
  };
}

export function CategoryPage({ id }: { id: Category }) {
  const c = categoryInfo(id);
  const list = devicesIn(id);
  const brands = [...new Set(list.map((d) => d.brand))];
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <PageHeader crumbs={[{ name: c.label, href: c.path }]} kicker="Specs & prices" title={`Latest ${c.label}`} description={intro[id]}>
        <Stats items={[[c.label.toLowerCase(), list.length], ["brands", brands.length], ["newest", list[0]?.name ?? "—"]]} />
      </PageHeader>
      <LeaderboardAd />
      {list.length ? (
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {list.map((d, i) => (
            <Fragment key={d.slug}>
              {i > 0 && i % 8 === 0 && (
                <div className="col-span-full">
                  <InContentAd className="my-0" />
                </div>
              )}
              <div data-reveal="">
                <DeviceCard device={d} badge={i < 3 ? "NEW" : undefined} />
              </div>
            </Fragment>
          ))}
        </div>
      ) : (
        <p className="rounded-lg bg-surface p-10 text-center text-muted shadow-sm">New {c.label.toLowerCase()} are coming soon.</p>
      )}
      <RectangleAd />
      <NativeAd />
    </div>
  );
}
