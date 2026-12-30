import type { Metadata } from "next";
import { clip, fitTitle } from "@/lib/seo";
import { notFound } from "next/navigation";
import { leaks } from "@/data/leaks";
import Link from "next/link";
import { getDevice } from "@/lib/devices";
import { getGuide } from "@/lib/guides";
import { GuideSection } from "@/components/GuideSection";
import type { LeakConfidence } from "@/data/types";
import { absoluteUrl, formatDate, site } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Countdown } from "@/components/Countdown";
import { RectangleAd } from "@/components/ads/AdBanner";
import { NativeAd } from "@/components/ads/NativeAd";

const getLeak = (slug: string) => leaks.find((l) => l.slug === slug);

// Every path is prerendered at build time; opt out of dev-only instant-navigation checks.
export const instant = false;

export function generateStaticParams() {
  // Cache Components needs at least one param at build time; this placeholder 404s.
  return leaks.length ? leaks.map((l) => ({ slug: l.slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/leaks/[slug]">): Promise<Metadata> {
  const l = getLeak((await params).slug);
  if (!l) return {};
  return {
    title: fitTitle(
      `${l.name} Leaks: Release Date, Specs & Price Rumors`,
      `${l.name} Leaks: Release Date, Specs & Price`,
      `${l.name} Leaks: Specs, Price & Release Date`,
      `${l.name} Leaks & Rumors`,
    ),
    description: clip(`${l.name} leaks and rumours: ${l.summary}`),
    alternates: { canonical: `/leaks/${l.slug}` },
  };
}

const badge: Record<LeakConfidence, string> = {
  confirmed: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  likely: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  rumor: "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
};

export default async function LeakPage({ params }: PageProps<"/leaks/[slug]">) {
  const l = getLeak((await params).slug);
  if (!l) notFound();
  const guide = getGuide("leaks", l.slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <Breadcrumbs items={[{ name: "Leaks", href: "/leaks" }, { name: l.name, href: `/leaks/${l.slug}` }]} />
      <p className="text-sm text-muted">{l.brand} · Leak tracker</p>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{l.name}: everything we know so far</h1>
      <p className="mt-3 text-muted">{l.summary}</p>
      {getDevice(l.slug) && (
        <p className="mt-3 rounded-md bg-surface shadow-sm px-4 py-3 text-sm">
          It&apos;s official.{" "}
          <Link href={`/specs/${l.slug}`} className="font-semibold text-accent hover:underline">
            See the full {l.name} specs and price →
          </Link>
        </p>
      )}
      <div className="mt-5 flex flex-wrap gap-3 text-sm">
        <div className="rounded-md bg-surface shadow-sm px-4 py-3">
          <p className="text-xs text-muted">{l.expectedDateIsExact ? "Launches in" : "Expected release"}</p>
          <p className="font-semibold">{l.expectedDateIsExact ? <Countdown to={l.expectedDate} /> : l.expectedDate}</p>
        </div>
        <div className="rounded-md bg-surface shadow-sm px-4 py-3">
          <p className="text-xs text-muted">Last updated</p>
          <p className="font-semibold">{formatDate(l.updatedAt)}</p>
        </div>
      </div>

      <section>
        <h2 className="text-xl font-bold mb-3">What to expect</h2>
        <div className="rounded-lg bg-surface shadow-sm divide-y divide-border">
          {l.expectations.map((e) => (
            <div key={e.label} className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
              <span className="w-32 font-medium text-muted">{e.label}</span>
              <span className="flex-1">{e.value}</span>
              <span className={`text-[11px] font-semibold uppercase px-2 py-0.5 rounded-full ${badge[e.confidence]}`}>{e.confidence}</span>
            </div>
          ))}
        </div>
      </section>

      {guide && (
        <div className="mt-6">
          <GuideSection guide={guide} />
        </div>
      )}

      <RectangleAd />

      <section>
        <h2 className="text-xl font-bold mb-3">Leak timeline</h2>
        <ol className="relative border-l-2 border-border ml-2 space-y-6">
          {l.timeline.map((t) => (
            <li key={t.date + t.title} className="pl-5 relative">
              <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-accent" />
              <p className="text-xs text-muted">{formatDate(t.date)}</p>
              <h3 className="font-semibold">{t.title}</h3>
              <p className="mt-1 text-sm">{t.body}</p>
              {t.source && (
                <p className="mt-1 text-xs text-muted">
                  Source:{" "}
                  <a href={t.source.url} target="_blank" rel="nofollow noopener" className="text-accent underline">
                    {t.source.name}
                  </a>
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <NativeAd />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: `${l.name}: everything we know so far`,
          description: l.summary,
          dateModified: l.updatedAt,
          datePublished: l.timeline.at(-1)?.date ?? l.updatedAt,
          mainEntityOfPage: absoluteUrl(`/leaks/${l.slug}`),
          author: { "@type": "Organization", name: "SpecSpy Team", url: absoluteUrl("/about") },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
    </div>
  );
}
