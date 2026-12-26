import type { Metadata } from "next";
import { clip, fitTitle } from "@/lib/seo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { devices } from "@/data/devices";
import {
  categoryInfo,
  comparisonsFor,
  devicesIn,
  fullName,
  getDevice,
} from "@/lib/devices";
import { articlesForDevice } from "@/lib/articles";
import { getGuide } from "@/lib/guides";
import { GuideSection } from "@/components/GuideSection";
import { absoluteUrl, formatDate } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Cover, Icons, Panel, SectionTitle } from "@/components/Cover";
import { Phone3D } from "@/components/Phone3D";
import { marketPkPrice, pkPrice, priceInfo, publishedPrice } from "@/lib/price";
import { LocalPriceRow, PriceStat } from "@/components/currency/Price";
import { deviceOptions } from "@/lib/options";
import { DeviceRow, StatusBadge } from "@/components/DeviceCard";
import { ArticleCard } from "@/components/ArticleCard";
import { CompareTool } from "@/components/CompareTool";
import { InContentAd, LeaderboardAd, RectangleAd, SkyscraperAd } from "@/components/ads/AdBanner";
import { NativeAd } from "@/components/ads/NativeAd";

// Every path is prerendered at build time; opt out of dev-only instant-navigation checks.
export const instant = false;

export function generateStaticParams() {
  return devices.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/specs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDevice(slug);
  if (!d) return {};
  const name = fullName(d);
  const pk = pkPrice(d);
  const price = pk ? `, price in Pakistan ${pk.text}` : d.priceUsd ? `, price $${d.priceUsd}` : "";
  return {
    title: fitTitle(
      `${name} Price in Pakistan, Specs & Release Date`,
      `${name} Price in Pakistan & Full Specs`,
      `${name} Price in Pakistan & Specs`,
      `${name} Specs & Price`,
      `${name} Specs`,
    ),
    description: clip(`${name} specs${price}: ${d.highlights.display}, ${d.highlights.chip}, ${d.highlights.battery}. Pros, cons and comparisons.`),
    alternates: { canonical: `/specs/${d.slug}` },
    openGraph: {
      type: "article",
      url: `/specs/${d.slug}`,
      ...(d.image ? { images: [{ url: d.image.src, width: d.image.width, height: d.image.height, alt: d.image.alt }] } : {}),
    },
  };
}

export default async function SpecPage({ params }: PageProps<"/specs/[slug]">) {
  const { slug } = await params;
  const d = getDevice(slug);
  if (!d) notFound();

  const name = fullName(d);
  const pk = pkPrice(d);
  const market = marketPkPrice(d);
  const published = publishedPrice(d);
  const cat = categoryInfo(d.category);
  const comparisons = comparisonsFor(d).slice(0, 8);
  const related = devicesIn(d.category).filter((x) => x.slug !== d.slug).slice(0, 5);
  const articles = articlesForDevice(d.slug).slice(0, 3);
  const guide = getGuide("specs", d.slug);

  const faqs: [string, string][] = [
    [
      `When was the ${name} released?`,
      d.status === "released"
        ? `The ${name} was released on ${formatDate(d.releaseDate)}.`
        : `The ${name} is expected around ${formatDate(d.releaseDate)}. The date is not final yet.`,
    ],
    ...(pk
      ? [[
          `What is the price of the ${name} in Pakistan?`,
          pk.official
            ? `The official price of the ${name} in Pakistan is ${pk.text} (${pk.note}). Prices can change with offers and storage options.`
            : market
            ? `${d.brand} does not sell the ${name} officially in Pakistan. ${market.sourceName} lists it at ${market.text} (${market.note}), checked ${formatDate(market.checked)}. Converted from the US price, it would cost about ${pk.text.replace("≈ ", "")} before PTA tax. Non-PTA phones need PTA tax paid before they work on local networks.`
            : `There is no official Pakistan price yet. Converted from the US price, the ${name} costs about ${pk.text.replace("≈ ", "")}. Shop prices in Pakistan are usually higher because of PTA tax and import duties.`,
        ] as [string, string]]
      : []),
    ...(d.priceUsd
      ? [[`How much does the ${name} cost in the US?`, `The ${name} launched at $${d.priceUsd} in the US. Prices vary by storage option and retailer.`] as [string, string]]
      : []),
    [`What chip does the ${name} use?`, `The ${name} uses the ${d.highlights.chip}.`],
    [`How big is the ${name} battery?`, `The ${name} has a ${d.highlights.battery} battery.`],
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Breadcrumbs items={[{ name: cat.label, href: cat.path }, { name: d.name, href: `/specs/${d.slug}` }]} />

      <header
        className={`enter grid gap-6 items-center rounded-lg bg-surface shadow-sm p-5 sm:p-6 ${d.image ? "md:grid-cols-[minmax(0,420px)_1fr]" : "md:grid-cols-[220px_1fr]"}`}
      >
        <div className="grid place-items-center">
          {d.image ? (
            <figure className="w-full">
              <div data-tilt="6" className="hover-img relative rounded-lg overflow-hidden shadow-lg">
                <Cover
                  brand={d.brand}
                  category={d.category}
                  image={d.image}
                  className="aspect-[1200/630]"
                  sizes="(max-width: 768px) 100vw, 420px"
                  priority
                />
              </div>
              <figcaption className="mt-1.5 text-[11px] text-muted">
                Image:{" "}
                <a href={d.image.sourceUrl} target="_blank" rel="nofollow noopener" className="underline hover:text-accent">
                  {d.image.credit}
                </a>
              </figcaption>
            </figure>
          ) : d.category === "phones" ? (
            <Phone3D brand={d.brand} name={d.name} lines={[d.highlights.display, d.highlights.chip, d.highlights.battery]} width={140} />
          ) : (
            <div data-tilt="12" className="relative w-full max-w-[200px] rounded-lg overflow-hidden shadow-lg">
              <Cover brand={d.brand} category={d.category} image={d.image} className="aspect-[3/4]" iconClass="w-1/2 h-1/2" />
            </div>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="text-sm text-muted">{d.brand}</p>
            <StatusBadge status={d.status} />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{name} specs</h1>
          <p className="mt-3 text-muted max-w-2xl">{d.summary}</p>
          <dl className="mt-5 grid grid-cols-2 2xl:grid-cols-4 gap-3 text-sm">
            {[
              ["Display", d.highlights.display],
              ["Chip", d.highlights.chip],
              ["Battery", d.highlights.battery],
            ].map(([k, v]) => (
              <div key={k} className="rounded-md bg-chip/70 p-3 transition hover:bg-accent-soft">
                <dt className="text-xs text-muted">{k}</dt>
                <dd className="font-semibold mt-0.5">{v}</dd>
              </div>
            ))}
            {/* Price follows the visitor's currency; falls back to the release date when no price is known. */}
            <div className="rounded-md bg-chip/70 p-3 transition hover:bg-accent-soft">
              <PriceStat info={priceInfo(d)} fallbackLabel="Release" fallbackValue={formatDate(d.releaseDate)} />
            </div>
          </dl>
        </div>
      </header>

      <LeaderboardAd />

      <div className="grid gap-6 lg:grid-cols-[1fr_300px] items-start">
        <div className="min-w-0 space-y-6">
          <Panel>
            <SectionTitle icon={Icons.grid}>Full specifications</SectionTitle>
            <div className="overflow-hidden rounded-md border border-border">
              <table className="w-full text-sm">
                <tbody>
                  <tr className="border-b border-border">
                    <th scope="row" className="w-36 sm:w-44 bg-chip/60 px-4 py-2.5 text-left font-semibold align-top">Release date</th>
                    <td className="px-4 py-2.5">{formatDate(d.releaseDate)}</td>
                  </tr>
                  {pk && (
                    <tr className="border-b border-border">
                      <th scope="row" className="w-36 sm:w-44 bg-chip/60 px-4 py-2.5 text-left font-semibold align-top">Price in Pakistan</th>
                      <td className="px-4 py-2.5">
                        <span className="font-semibold text-accent">{pk.text}</span>
                        <span className="block text-xs text-muted">
                          {pk.sourceUrl ? (
                            <a href={pk.sourceUrl} target="_blank" rel="nofollow noopener" className="underline hover:text-accent">{pk.note}</a>
                          ) : (
                            pk.note
                          )}
                        </span>
                      </td>
                    </tr>
                  )}
                  {market && (
                    <tr className="border-b border-border">
                      <th scope="row" className="w-36 sm:w-44 bg-chip/60 px-4 py-2.5 text-left font-semibold align-top">Shop price in Pakistan</th>
                      <td className="px-4 py-2.5">
                        <span className="font-semibold">{market.text}</span>
                        <span className="block text-xs text-muted">
                          {market.note}, via{" "}
                          <a href={market.sourceUrl} target="_blank" rel="nofollow noopener" className="underline hover:text-accent">{market.sourceName}</a>
                          {" "}({formatDate(market.checked)}). Not sold officially in Pakistan.
                        </span>
                      </td>
                    </tr>
                  )}
                  {d.priceUsd && (
                    <tr className="border-b border-border">
                      <th scope="row" className="w-36 sm:w-44 bg-chip/60 px-4 py-2.5 text-left font-semibold align-top">US launch price</th>
                      <td className="px-4 py-2.5">${d.priceUsd}</td>
                    </tr>
                  )}
                  <LocalPriceRow
                    infos={[priceInfo(d)]}
                    labelClass="w-36 sm:w-44 bg-chip/60 px-4 py-2.5 text-left font-semibold align-top"
                    cellClass="px-4 py-2.5"
                  />
                  {d.specs.map((g) => (
                    <SpecGroupRows key={g.title} title={g.title} rows={g.rows} />
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>

          {guide && <GuideSection guide={guide} />}

          <InContentAd className="my-0" />

          <div className="grid gap-4 sm:grid-cols-2" data-reveal="">
            <div className="rounded-lg bg-surface p-5 shadow-sm border-t-4 border-emerald-500">
              <h2 className="flex items-center gap-2 font-bold text-emerald-600">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-100 text-xs">✓</span> What we like
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {d.pros.map((p) => (
                  <li key={p} className="flex gap-2"><span className="text-emerald-500">●</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg bg-surface p-5 shadow-sm border-t-4 border-rose-500">
              <h2 className="flex items-center gap-2 font-bold text-rose-600">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-rose-100 text-xs">✗</span> Watch out for
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {d.cons.map((c) => (
                  <li key={c} className="flex gap-2"><span className="text-rose-500">●</span>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          <NativeAd />

          <Panel reveal={false}>
            <SectionTitle icon={Icons.compare} href="/compare">Compare the {d.name}</SectionTitle>
            <CompareTool initialA={d.slug} options={deviceOptions()} />
            {comparisons.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {comparisons.map((p) => {
                  const other = p.a.slug === d.slug ? p.b : p.a;
                  return (
                    <li key={p.slug}>
                      <Link
                        href={`/compare/${p.slug}`}
                        className="inline-flex items-center gap-1 rounded-full bg-chip px-3 py-1.5 text-sm transition hover:bg-accent hover:text-white"
                      >
                        <span className="text-[10px] font-bold opacity-70">VS</span> {fullName(other)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </Panel>

          <InContentAd className="my-0" />

          <Panel>
            <SectionTitle icon={Icons.star}>Frequently asked questions</SectionTitle>
            <div className="divide-y divide-border rounded-md border border-border">
              {faqs.map(([q, a], i) => (
                <details key={q} className="group" open={i < 2}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold transition-colors hover:text-accent">
                    {q}
                    <span aria-hidden className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-chip text-sm transition-transform duration-300 group-open:rotate-45 group-open:bg-accent group-open:text-white">+</span>
                  </summary>
                  <p className="px-4 pb-4 text-sm text-muted">{a}</p>
                </details>
              ))}
            </div>
          </Panel>
        </div>

        <aside className="space-y-6 lg:self-stretch">
          <RectangleAd className="my-0" eager />
          {articles.length > 0 && (
            <Panel>
              <SectionTitle icon={Icons.news}>Latest on {d.name}</SectionTitle>
              <div className="space-y-3">
                {articles.map((a) => <ArticleCard key={a.slug} article={a} />)}
              </div>
            </Panel>
          )}
          {related.length > 0 && (
            <Panel>
              <SectionTitle icon={Icons.trend} href={cat.path}>Similar {cat.label.toLowerCase()}</SectionTitle>
              <div className="divide-y divide-border">
                {related.map((r) => <DeviceRow key={r.slug} device={r} />)}
              </div>
            </Panel>
          )}
          <SkyscraperAd />
        </aside>
      </div>

      <JsonLd
        data={[
          // Google requires a price (offers), review or rating on every Product.
          // Devices without a published price get no Product markup at all.
          ...(published
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "Product",
                  ...(d.image ? { image: absoluteUrl(d.image.src) } : {}),
                  name,
                  brand: { "@type": "Brand", name: d.brand },
                  description: d.summary,
                  url: absoluteUrl(`/specs/${d.slug}`),
                  releaseDate: d.releaseDate,
                  offers: {
                    "@type": "Offer",
                    price: published.price,
                    priceCurrency: published.currency,
                    url: published.url ?? absoluteUrl(`/specs/${d.slug}`),
                  },
                  additionalProperty: d.specs.flatMap((g) =>
                    g.rows.map(([label, value]) => ({ "@type": "PropertyValue", name: `${g.title}: ${label}`, value })),
                  ),
                },
              ]
            : []),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(([q, a]) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          },
        ]}
      />
    </div>
  );
}

function SpecGroupRows({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <>
      <tr className="border-b border-border">
        <th colSpan={2} scope="colgroup" className="px-4 pt-4 pb-1.5 text-left text-xs font-bold uppercase tracking-wide text-accent">
          {title}
        </th>
      </tr>
      {rows.map(([label, value]) => (
        <tr key={label} className="border-b border-border last:border-0 transition-colors hover:bg-chip/40">
          <th scope="row" className="w-36 sm:w-44 px-4 py-2.5 text-left font-medium text-muted align-top">{label}</th>
          <td className="px-4 py-2.5">{value}</td>
        </tr>
      ))}
    </>
  );
}
