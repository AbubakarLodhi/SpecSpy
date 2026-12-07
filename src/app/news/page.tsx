import type { Metadata } from "next";
import Link from "next/link";
import { allArticles } from "@/lib/articles";
import { allDevices } from "@/lib/devices";
import { ArticleCard } from "@/components/ArticleCard";
import { DeviceCard } from "@/components/DeviceCard";
import { Icons, Panel, SectionTitle } from "@/components/Cover";
import { PageHeader, Stats } from "@/components/PageHeader";
import { LeaderboardAd, RectangleAd } from "@/components/ads/AdBanner";
import { NativeAd } from "@/components/ads/NativeAd";

export const metadata: Metadata = {
  title: "Latest Tech News, Leaks & Buying Guides",
  description: "The latest news, leaks, launches and buying guides for phones, laptops and smartwatches.",
  alternates: { canonical: "/news" },
};

export default function NewsIndex() {
  const articles = allArticles();
  const [lead, ...rest] = articles;
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 space-y-6">
      <PageHeader
        crumbs={[{ name: "News", href: "/news" }]}
        kicker="Newsroom"
        title="Latest news"
        description="Launches, leaks, software updates and buying guides, written in plain language."
      >
        <Stats items={[["articles", articles.length]]} />
      </PageHeader>

      <LeaderboardAd className="my-0" />

      {lead ? (
        <>
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2" data-reveal="">
              <ArticleCard article={lead} />
            </div>
            <div className="grid gap-5">
              {rest.slice(0, 2).map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          </div>
          {rest.length > 2 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {rest.slice(2).map((a) => (
                <div key={a.slug} data-reveal="">
                  <ArticleCard article={a} />
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <Panel>
          <div className="py-6 text-center">
            <p className="font-heading text-lg font-bold">Fresh stories are on the way</p>
            <p className="mt-1 text-muted">Meanwhile, catch up on the latest devices and their full specs.</p>
            <Link href="/phones" className="btn mt-4 inline-block rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white">
              Browse latest phones
            </Link>
          </div>
        </Panel>
      )}

      <Panel>
        <SectionTitle icon={Icons.bolt} href="/phones">Just launched</SectionTitle>
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {allDevices().slice(0, 4).map((d) => <DeviceCard key={d.slug} device={d} />)}
        </div>
      </Panel>
      <RectangleAd />
      <NativeAd />
    </div>
  );
}
