import type { Metadata } from "next";
import Link from "next/link";
import { bestLists } from "@/lib/devices";
import { Cover } from "@/components/Cover";
import { PageHeader, Stats } from "@/components/PageHeader";
import { LeaderboardAd, RectangleAd } from "@/components/ads/AdBanner";
import { NativeAd } from "@/components/ads/NativeAd";

export const metadata: Metadata = {
  title: "Best Phones, Laptops & Smartwatches: Buying Guides",
  description: "Our buying guides for the best phones, laptops and smartwatches by budget, battery life and camera, with prices in Pakistan.",
  alternates: { canonical: "/best" },
};

export default function BestIndex() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <PageHeader
        crumbs={[{ name: "Best", href: "/best" }]}
        kicker="Buying guides"
        title="Best picks"
        description="Shortlists of the best devices for every budget and need, built from our spec database and updated as new devices launch."
      >
        <Stats items={[["guides", bestLists.length]]} />
      </PageHeader>
      <LeaderboardAd />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {bestLists.map((b) => {
          const picks = b.pick();
          return (
            <Link key={b.slug} href={`/best/${b.slug}`} data-tilt="6" data-reveal="" className="hover-img group relative block overflow-hidden rounded-lg bg-surface shadow-sm">
              <div className="grid grid-cols-3 gap-px bg-border">
                {picks.slice(0, 3).map((d) => (
                  <Cover key={d.slug} brand={d.brand} category={d.category} image={d.image} className="aspect-square" iconClass="w-1/2 h-1/2" showBrand={false} sizes="140px" />
                ))}
                {Array.from({ length: Math.max(0, 3 - picks.length) }).map((_, i) => (
                  <div key={i} className="aspect-square bg-chip" />
                ))}
              </div>
              <div className="p-4 pop-3d">
                <span className="inline-block rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">Guide</span>
                <h2 className="mt-2 font-bold group-hover:text-accent transition-colors">{b.title}</h2>
                <p className="mt-1 text-sm text-muted line-clamp-2">{b.description}</p>
                <p className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-muted">{picks.length} devices ranked</span>
                  <span className="arrow-link font-semibold text-accent">View list <span aria-hidden>→</span></span>
                </p>
              </div>
            </Link>
          );
        })}
      </div>
      <RectangleAd />
      <NativeAd />
    </div>
  );
}
