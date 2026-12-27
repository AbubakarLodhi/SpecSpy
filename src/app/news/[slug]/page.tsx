import type { Metadata } from "next";
import { clip, fitTitle } from "@/lib/seo";
import { notFound } from "next/navigation";
import { allArticles, articleTypeLabel, getArticle } from "@/lib/articles";
import { getDevice } from "@/lib/devices";
import { absoluteUrl, formatDate, site } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { DeviceRow } from "@/components/DeviceCard";
import { ArticleRow } from "@/components/ArticleCard";
import { Badge, Cover, Icons, Panel, SectionTitle } from "@/components/Cover";
import { LeaderboardAd, RectangleAd, SkyscraperAd } from "@/components/ads/AdBanner";
import { NativeAd } from "@/components/ads/NativeAd";

// Every path is prerendered at build time; opt out of dev-only instant-navigation checks.
export const instant = false;

export function generateStaticParams() {
  const slugs = allArticles().map((a) => ({ slug: a.slug }));
  // Cache Components needs at least one param at build time; this placeholder 404s.
  return slugs.length ? slugs : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return {};
  const image = a.devices.map((s) => getDevice(s)?.image).find(Boolean);
  return {
    title: fitTitle(a.seoTitle ?? a.title, a.title),
    description: clip(a.description),
    alternates: { canonical: `/news/${a.slug}` },
    openGraph: {
      type: "article",
      url: `/news/${a.slug}`,
      title: a.title,
      description: a.description,
      publishedTime: a.date,
      modifiedTime: a.updated ?? a.date,
      images: image
        ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
        : [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
    },
  };
}

/** Split the article roughly in half at a heading so an ad can sit in the middle. */
function splitForAd(html: string) {
  const heads = [...html.matchAll(/<h2/g)].map((m) => m.index!);
  if (heads.length < 3) return [html, ""];
  const mid = heads[Math.floor(heads.length / 2)];
  return [html.slice(0, mid), html.slice(mid)];
}

export default async function ArticlePage({ params }: PageProps<"/news/[slug]">) {
  const a = getArticle((await params).slug);
  if (!a) notFound();

  const [first, second] = splitForAd(a.html);
  const devices = a.devices.map(getDevice).filter((d) => d !== undefined);
  const cover = devices[0];
  const more = allArticles().filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumbs items={[{ name: "News", href: "/news" }, { name: a.title, href: `/news/${a.slug}` }]} />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px] items-start">
        <article className="enter min-w-0 rounded-lg bg-surface shadow-sm">
          {cover && (
            <div className="relative overflow-hidden rounded-t-lg">
              <Cover brand={cover.brand} category={cover.category} image={cover.image} className="aspect-[1200/560]" sizes="(max-width: 1024px) 100vw, 860px" priority />
              {cover.image && (
                <span className="absolute bottom-2 right-3 rounded bg-black/50 px-1.5 py-0.5 text-[10px] text-white/80">Image: {cover.image.credit}</span>
              )}
            </div>
          )}
          <div className="p-5 sm:p-8">
            <Badge>{articleTypeLabel[a.type]}</Badge>
            <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold leading-tight">{a.title}</h1>
            <p className="mt-3 text-lg text-muted">{a.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-border py-3 text-sm text-muted">
              <span className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-xs font-bold text-white">{a.author.charAt(0)}</span>
                <b className="text-heading">{a.author}</b>
              </span>
              <span>{formatDate(a.date)}</span>
              {a.updated && a.updated !== a.date && <span>Updated {formatDate(a.updated)}</span>}
              <span>{a.readingMinutes} min read</span>
            </div>
            <LeaderboardAd />
            <div className="prose-article guide-article" dangerouslySetInnerHTML={{ __html: first }} />
            {second && (
              <>
                <RectangleAd />
                <div className="prose-article guide-article" dangerouslySetInnerHTML={{ __html: second }} />
              </>
            )}
            <NativeAd />
          </div>
        </article>

        <aside className="space-y-6 lg:self-stretch">
          <RectangleAd className="my-0" />
          {devices.length > 0 && (
            <Panel>
              <SectionTitle icon={Icons.star}>In this article</SectionTitle>
              <div className="divide-y divide-border">{devices.map((d) => <DeviceRow key={d.slug} device={d} />)}</div>
            </Panel>
          )}
          {more.length > 0 && (
            <Panel>
              <SectionTitle icon={Icons.news} href="/news">More from {site.name}</SectionTitle>
              <div className="divide-y divide-border">{more.map((m) => <ArticleRow key={m.slug} article={m} />)}</div>
            </Panel>
          )}
          <SkyscraperAd short />
        </aside>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": a.type === "news" || a.type === "leak" ? "NewsArticle" : "Article",
          headline: a.title,
          description: a.description,
          datePublished: a.date,
          dateModified: a.updated ?? a.date,
          mainEntityOfPage: absoluteUrl(`/news/${a.slug}`),
          author: { "@type": "Organization", name: a.author, url: absoluteUrl("/about") },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
    </div>
  );
}
