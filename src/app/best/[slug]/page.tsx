import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bestLists, fullName, getBestList } from "@/lib/devices";
import { absoluteUrl } from "@/lib/site";
import { PageHeader, Stats } from "@/components/PageHeader";
import { PriceLine } from "@/components/DeviceCard";
import { JsonLd } from "@/components/JsonLd";
import { Cover } from "@/components/Cover";
import { InContentAd, LeaderboardAd } from "@/components/ads/AdBanner";
import { Fragment } from "react";
import { NativeAd } from "@/components/ads/NativeAd";

// Every path is prerendered at build time; opt out of dev-only instant-navigation checks.
export const instant = false;

export function generateStaticParams() {
  return bestLists.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/best/[slug]">): Promise<Metadata> {
  const b = getBestList((await params).slug);
  if (!b) return {};
  return { title: b.seoTitle ?? b.title, description: b.description, alternates: { canonical: `/best/${b.slug}` } };
}

export default async function BestPage({ params }: PageProps<"/best/[slug]">) {
  const b = getBestList((await params).slug);
  if (!b) notFound();
  const list = b.pick();
  const intro = b.intro?.(list) ?? [];
  const faq = b.faq?.(list) ?? [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <PageHeader
        crumbs={[{ name: "Best", href: "/best" }, { name: b.title, href: `/best/${b.slug}` }]}
        kicker="Buying guide"
        title={b.title}
        description={b.description}
      >
        <Stats items={[["devices ranked", list.length], ...(b.updated ? ([["updated", b.updated]] as [string, string][]) : [])]} />
      </PageHeader>
      {intro.length > 0 && (
        <div className="mb-6 space-y-3 text-[15px] leading-relaxed">
          {intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
      {b.table && list.length > 0 && (
        <div className="mb-6 overflow-x-auto rounded-lg bg-surface shadow-sm">
          <table className="w-full text-sm">
            <caption className="sr-only">{b.title}: quick comparison</caption>
            <thead>
              <tr className="text-left text-muted">
                <th className="p-3">#</th>
                <th className="p-3">{list[0]?.category === "laptops" ? "Laptop" : list[0]?.category === "watches" ? "Watch" : "Phone"}</th>
                {b.table.map((c) => (
                  <th key={c.label} className="p-3">{c.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map((d, i) => (
                <tr key={d.slug} className="border-t border-black/5 dark:border-white/10">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3">
                    <Link href={`/specs/${d.slug}`} className="font-semibold hover:text-accent">{fullName(d)}</Link>
                  </td>
                  {b.table!.map((c) => (
                    <td key={c.label} className="p-3 whitespace-nowrap">{c.value(d)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <LeaderboardAd />
      {list.length ? (
        <ol className="space-y-4">
          {list.map((d, i) => (
            <Fragment key={d.slug}>
            {i > 0 && i % 3 === 0 && (
              <li aria-hidden>
                <InContentAd className="my-0" />
              </li>
            )}
            <li data-reveal="" className="lift hover-img rounded-lg bg-surface shadow-sm p-5">
              <div className="flex gap-4">
                <Cover brand={d.brand} category={d.category} image={d.image} className="shrink-0 w-24 h-24 sm:w-32 sm:h-24 rounded-md" iconClass="w-1/2 h-1/2" showBrand={false} sizes="160px" />
                <div className="min-w-0">
                  <h2 className="font-bold text-lg">
                    <span className="mr-2 inline-grid h-7 w-7 place-items-center rounded-full bg-accent align-middle text-sm text-white">{i + 1}</span>{fullName(d)}
                  </h2>
                  <p className="mt-1 text-sm text-muted">{b.reason(d)}</p>
                  <PriceLine device={d} />
                  <p className="mt-2 text-sm">{d.summary}</p>
                  <p className="mt-2 text-sm">
                    <span className="text-emerald-600 dark:text-emerald-400">✓ {d.pros[0]}</span>
                    {d.cons[0] && <span className="ml-3 text-rose-600 dark:text-rose-400">✗ {d.cons[0]}</span>}
                  </p>
                  <Link href={`/specs/${d.slug}`} className="arrow-link mt-3 inline-block text-sm font-semibold text-accent">
                    Full {d.name} specs <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            </li>
            </Fragment>
          ))}
        </ol>
      ) : (
        <p className="text-muted">No devices match this list yet.</p>
      )}
      {faq.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-xl font-bold">Frequently asked questions</h2>
          <div className="space-y-3">
            {faq.map((f) => (
              <details key={f.q} className="rounded-lg bg-surface p-4 shadow-sm">
                <summary className="cursor-pointer font-semibold">{f.q}</summary>
                <p className="mt-2 text-sm">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      <NativeAd />
      {faq.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }}
        />
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: b.title,
          itemListElement: list.map((d, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: fullName(d),
            url: absoluteUrl(`/specs/${d.slug}`),
          })),
        }}
      />
    </div>
  );
}
