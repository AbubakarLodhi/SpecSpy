import type { Metadata } from "next";
import { clip, fitTitle } from "@/lib/seo";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import type { Device } from "@/data/types";
import {
  allComparisons,
  isFeaturedComparison,
  categoryInfo,
  compareVerdicts,
  comparisonsFor,
  fullName,
  parseCompareSlug,
} from "@/lib/devices";
import { absoluteUrl, formatDate } from "@/lib/site";
import { getGuide } from "@/lib/guides";
import { GuideSection } from "@/components/GuideSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Cover, Icons, Panel, SectionTitle } from "@/components/Cover";
import { PriceLine } from "@/components/DeviceCard";
import { pkPrice, priceInfo } from "@/lib/price";
import { LocalPriceRow } from "@/components/currency/Price";
import { deviceOptions } from "@/lib/options";
import { CompareTool } from "@/components/CompareTool";
import { InContentAd } from "@/components/ads/AdBanner";
import { NativeAd } from "@/components/ads/NativeAd";

// Every path is prerendered at build time; opt out of dev-only instant-navigation checks.
export const instant = false;

export function generateStaticParams() {
  return allComparisons().map((p) => ({ pair: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/compare/[pair]">): Promise<Metadata> {
  const parsed = parseCompareSlug((await params).pair);
  if (!parsed) return {};
  const { a, b, canonical } = parsed;
  return {
    title: fitTitle(
      `${fullName(a)} vs ${fullName(b)}: Specs Comparison`,
      `${fullName(a)} vs ${fullName(b)}: Specs & Price`,
      `${fullName(a)} vs ${fullName(b)}`,
      `${a.name} vs ${b.name}: Specs & Price`,
      `${a.name} vs ${b.name}`,
    ),
    description: clip(`${fullName(a)} vs ${fullName(b)}: compare ${a.category === "laptops" ? "display, chip, memory, battery life, weight" : a.category === "watches" ? "display, chip, health sensors, battery life" : "display, chip, cameras, battery, charging"} and price side by side, and see which one is better for you.`),
    alternates: { canonical: `/compare/${canonical}` },
    ...(isFeaturedComparison(canonical) ? {} : { robots: { index: false, follow: true } }),
  };
}

/** Merge both devices' spec groups into aligned rows. */
function mergedRows(a: Device, b: Device) {
  const groups: { title: string; rows: { label: string; a?: string; b?: string }[] }[] = [];
  const titles = [...new Set([...a.specs, ...b.specs].map((g) => g.title))];
  for (const title of titles) {
    const ga = a.specs.find((g) => g.title === title)?.rows ?? [];
    const gb = b.specs.find((g) => g.title === title)?.rows ?? [];
    const labels = [...new Set([...ga, ...gb].map(([l]) => l))];
    groups.push({
      title,
      rows: labels.map((label) => ({
        label,
        a: ga.find(([l]) => l === label)?.[1],
        b: gb.find(([l]) => l === label)?.[1],
      })),
    });
  }
  return groups;
}

export default async function ComparePage({ params }: PageProps<"/compare/[pair]">) {
  const { pair } = await params;
  const parsed = parseCompareSlug(pair);
  if (!parsed) notFound();
  if (parsed.canonical !== pair) permanentRedirect(`/compare/${parsed.canonical}`);

  const { a, b } = parsed;
  const verdicts = compareVerdicts(a, b);
  const groups = mergedRows(a, b);
  const guide = getGuide("compare", pair);
  // Pages hidden from search are only spec tables: no ads on them (Google's low-value content rule).
  const showAds = isFeaturedComparison(pair);
  const more = [...comparisonsFor(a), ...comparisonsFor(b)]
    .filter((p) => p.slug !== pair)
    .filter((p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i)
    .slice(0, 8);
  const title = `${fullName(a)} vs ${fullName(b)}`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 space-y-6">
      <Breadcrumbs items={[{ name: "Compare", href: "/compare" }, { name: `${a.name} vs ${b.name}`, href: `/compare/${pair}` }]} />

      {/* Face-off hero */}
      <section
        className="enter relative overflow-hidden rounded-lg bg-navy p-5 text-white sm:p-8"
        style={{ backgroundImage: "radial-gradient(circle at 50% 120%, rgba(227,30,36,0.45), transparent 60%)" }}
      >
        <p className="text-center text-[11px] font-bold uppercase tracking-widest text-accent">
          {categoryInfo(a.category).label} comparison
        </p>
        <h1 className="mt-2 text-center text-2xl font-extrabold leading-tight text-white sm:text-4xl">{title}</h1>
        <div className="relative mt-6 grid grid-cols-2 gap-4 sm:gap-10">
          {[a, b].map((d) => (
            <Link key={d.slug} href={`/specs/${d.slug}`} data-tilt="8" className="hover-img group relative block rounded-lg bg-white/5 p-3 text-center ring-1 ring-white/10 transition hover:bg-white/10 sm:p-4">
              <Cover brand={d.brand} category={d.category} image={d.image} className="aspect-[1200/630] rounded-md" iconClass="w-1/3 h-1/3" showBrand={false} sizes="(max-width: 640px) 45vw, 420px" priority />
              <p className="mt-3 text-[11px] uppercase tracking-wide text-gray-400">{d.brand}</p>
              <p className="font-heading font-bold text-white group-hover:text-accent transition-colors">{d.name}</p>
              <div className="flex justify-center [&_p:last-child]:!text-gray-400"><PriceLine device={d} compact /></div>
            </Link>
          ))}
          <span className="vs-pulse absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full bg-accent text-sm font-extrabold ring-4 ring-navy sm:h-16 sm:w-16 sm:text-lg">
            VS
          </span>
        </div>
      </section>

      {verdicts.length > 0 && (
        <Panel>
          <SectionTitle icon={Icons.bolt}>Quick verdict</SectionTitle>
          <ul className="grid gap-2 sm:grid-cols-2">
            {verdicts.map((v) => (
              <li key={v} className="flex gap-2 rounded-md bg-chip/60 p-3 text-sm">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-[10px] font-bold text-white">✓</span>
                {v}
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {guide && <GuideSection guide={guide} />}

      <Panel>
        <SectionTitle icon={Icons.grid}>Specs side by side</SectionTitle>
        <div className="overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[520px] text-sm">
            <thead>
              <tr className="border-b border-border bg-navy text-white">
                <th className="w-36 px-4 py-3 text-left font-semibold">Spec</th>
                <th className="px-4 py-3 text-left font-semibold">{a.name}</th>
                <th className="px-4 py-3 text-left font-semibold">{b.name}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <th scope="row" className="px-4 py-2.5 text-left font-medium text-muted">Release date</th>
                <td className="px-4 py-2.5">{formatDate(a.releaseDate)}</td>
                <td className="px-4 py-2.5">{formatDate(b.releaseDate)}</td>
              </tr>
              <tr className="border-b border-border">
                <th scope="row" className="px-4 py-2.5 text-left font-medium text-muted">Price in Pakistan</th>
                {[a, b].map((d) => {
                  const pk = pkPrice(d);
                  return (
                    <td key={d.slug} className="px-4 py-2.5">
                      {pk ? (
                        <>
                          <span className="font-semibold text-accent">{pk.text}</span>
                          <span className="block text-[11px] text-muted">{pk.official ? pk.note : "Approx., excludes PTA tax"}</span>
                        </>
                      ) : (
                        "—"
                      )}
                    </td>
                  );
                })}
              </tr>
              <tr className="border-b border-border">
                <th scope="row" className="px-4 py-2.5 text-left font-medium text-muted">US launch price</th>
                <td className="px-4 py-2.5">{a.priceUsd ? `$${a.priceUsd}` : "—"}</td>
                <td className="px-4 py-2.5">{b.priceUsd ? `$${b.priceUsd}` : "—"}</td>
              </tr>
              <LocalPriceRow
                infos={[priceInfo(a), priceInfo(b)]}
                labelClass="px-4 py-2.5 text-left font-medium text-muted"
                cellClass="px-4 py-2.5"
              />
              {groups.map((g) => (
                <GroupRows key={g.title} group={g} />
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {showAds && <InContentAd className="my-0" />}

      <div className="grid gap-4 sm:grid-cols-2" data-reveal="">
        {[a, b].map((d) => (
          <div key={d.slug} className="rounded-lg border-t-4 border-accent bg-surface p-5 shadow-sm">
            <h2 className="font-bold">Why buy the {d.name}?</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              {d.pros.map((p) => (
                <li key={p} className="flex gap-2"><span className="text-emerald-500">✓</span>{p}</li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-wide text-muted">Watch out for</p>
            <ul className="mt-1.5 space-y-1.5 text-sm text-muted">
              {d.cons.map((c) => (
                <li key={c} className="flex gap-2"><span className="text-rose-500">✗</span>{c}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {showAds && <NativeAd />}

      <Panel reveal={false}>
        <SectionTitle icon={Icons.compare} href="/compare">Compare other devices</SectionTitle>
        <CompareTool options={deviceOptions()} />
        {more.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={`/compare/${p.slug}`} className="inline-flex items-center gap-1 rounded-full bg-chip px-3 py-1.5 text-sm transition hover:bg-accent hover:text-white">
                  {p.a.name} <span className="text-[10px] font-bold opacity-70">VS</span> {p.b.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: title,
          // Plain links to each device's spec page (no "Product" here: Google requires a price on every Product).
          about: [a, b].map((d) => ({ "@type": "Thing", name: fullName(d), url: absoluteUrl(`/specs/${d.slug}`) })),
        }}
      />
    </div>
  );
}

function GroupRows({ group }: { group: { title: string; rows: { label: string; a?: string; b?: string }[] } }) {
  return (
    <>
      <tr className="border-b border-border">
        <th colSpan={3} scope="colgroup" className="px-4 pt-4 pb-1.5 text-left text-xs font-bold uppercase tracking-wide text-accent">
          {group.title}
        </th>
      </tr>
      {group.rows.map((r) => (
        <tr key={r.label} className="border-b border-border transition-colors hover:bg-chip/40">
          <th scope="row" className="px-4 py-2.5 text-left font-medium text-muted align-top">{r.label}</th>
          <td className="px-4 py-2.5 align-top">{r.a ?? "—"}</td>
          <td className="px-4 py-2.5 align-top">{r.b ?? "—"}</td>
        </tr>
      ))}
    </>
  );
}
