import type { Metadata } from "next";
import { Suspense } from "react";
import { allDevices, allComparisons, bestLists, fullName, getDevice } from "@/lib/devices";
import { allArticles } from "@/lib/articles";
import { pkPrice } from "@/lib/price";
import { leaks } from "@/data/leaks";
import { PageHeader } from "@/components/PageHeader";
import { SearchClient, type SearchItem } from "./SearchClient";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  const items: SearchItem[] = [
    ...allDevices().map((d) => ({
      title: fullName(d),
      href: `/specs/${d.slug}`,
      kind: "Specs",
      text: `${d.brand} ${d.category} ${d.highlights.chip}`,
      image: d.image?.src,
      meta: [d.highlights.chip, pkPrice(d)?.text].filter(Boolean).join(" · "),
    })),
    ...leaks.map((l) => ({ title: `${l.name} leaks`, href: `/leaks/${l.slug}`, kind: "Leaks", text: `${l.brand} ${l.summary}`, meta: `Expected ${l.expectedDate}` })),
    ...allArticles().map((a) => ({
      title: a.title,
      href: `/news/${a.slug}`,
      kind: "Article",
      text: a.description,
      image: a.devices.map(getDevice).find(Boolean)?.image?.src,
      meta: a.description,
    })),
    ...allComparisons().map((p) => ({
      title: `${fullName(p.a)} vs ${fullName(p.b)}`,
      href: `/compare/${p.slug}`,
      kind: "Compare",
      text: "comparison versus vs",
      image: p.a.image?.src,
      meta: "Side-by-side specs and prices",
    })),
    ...bestLists.map((b) => ({ title: b.title, href: `/best/${b.slug}`, kind: "Guide", text: b.description, image: b.pick()[0]?.image?.src, meta: b.description })),
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 space-y-6">
      <PageHeader crumbs={[{ name: "Search", href: "/search" }]} title="Search" description="Find any device, comparison, guide or story." />
      <Suspense fallback={<div className="h-16 rounded-lg bg-surface shadow-sm" />}>
        <SearchClient items={items} />
      </Suspense>
    </div>
  );
}
