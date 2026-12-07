import Link from "next/link";
import { allDevices, allComparisons, bestLists, categories, devicesIn, fullName, categoryInfo } from "@/lib/devices";
import { allArticles } from "@/lib/articles";
import { leaks } from "@/data/leaks";
import { formatDate } from "@/lib/site";
import { pkPrice } from "@/lib/price";
import { DeviceRow, DeviceTile, DeviceCard } from "@/components/DeviceCard";
import { ArticleRow } from "@/components/ArticleCard";
import { CompareCard } from "@/components/CompareCard";
import { Phone3D } from "@/components/Phone3D";
import { HeroDevice } from "@/components/HeroDevice";
import { IPhoneDuo3D } from "@/components/IPhoneDuo3D";
import { Icons, Kicker, Panel, SectionTitle } from "@/components/Cover";
import { InContentAd, LeaderboardAd, RectangleAd, SkyscraperAd } from "@/components/ads/AdBanner";
import { NativeAd } from "@/components/ads/NativeAd";

export default function Home() {
  const devices = allDevices();
  const [featured, ...rest] = devices;
  const phones = devicesIn("phones");
  const articles = allArticles();
  const pairs = allComparisons();
  // Prefer comparisons between the newest phones.
  const newest = new Set(phones.slice(0, 6).map((d) => d.slug));
  const hotPairs = pairs.filter((p) => newest.has(p.a.slug) && newest.has(p.b.slug));
  const valuePhones = phones.filter((d) => d.priceUsd).sort((a, b) => a.priceUsd! - b.priceUsd!).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 space-y-6">
      {/* ===== Hero ===== */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section
          className="enter lg:col-span-2 relative overflow-hidden rounded-lg bg-navy text-white"
          style={{ backgroundImage: "radial-gradient(circle at 80% 30%, rgba(227,30,36,0.35), transparent 55%)" }}
        >
          <div className="grid sm:grid-cols-[1fr_auto] items-center gap-4 p-6 sm:p-8">
            <div>
              <span className="inline-block rounded bg-accent px-2 py-0.5 text-[11px] font-bold uppercase">
                New · {categoryInfo(featured.category).label}
              </span>
              <h1 className="mt-3 text-2xl sm:text-4xl font-extrabold leading-tight text-white">
                {fullName(featured)}: full specs, price & release date
              </h1>
              <p className="mt-3 text-gray-300 max-w-xl">{featured.summary}</p>
              <p className="mt-3 text-xs text-gray-400">
                Released {formatDate(featured.releaseDate)}
                {pkPrice(featured) ? ` · Pakistan ${pkPrice(featured)!.text}` : ""}
                {featured.priceUsd ? ` · US $${featured.priceUsd}` : ""}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/specs/${featured.slug}`} className="btn rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white">
                  View full specs
                </Link>
                <Link href="/compare" className="btn rounded-md border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10">
                  Compare devices
                </Link>
              </div>
            </div>
            <div className="hidden sm:block">
              {featured.slug === "apple-iphone-duo" ? (
                <IPhoneDuo3D />
              ) : featured.image ? (
                <HeroDevice image={featured.image} brand={featured.brand} name={featured.name} chip={featured.highlights.chip} />
              ) : (
                <Phone3D
                  brand={featured.brand}
                  name={featured.name}
                  lines={[featured.highlights.display, featured.highlights.chip, featured.highlights.battery]}
                />
              )}
            </div>
          </div>
        </section>

        <Panel>
          <SectionTitle icon={Icons.bolt} href="/phones">Just launched</SectionTitle>
          <div className="divide-y divide-border">
            {rest.slice(0, 4).map((d) => <DeviceRow key={d.slug} device={d} />)}
          </div>
        </Panel>
      </div>

      {/* ===== Latest phones strip ===== */}
      <Panel>
        <SectionTitle icon={Icons.trend} href="/phones">Latest phones</SectionTitle>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
          {phones.slice(0, 6).map((d, i) => (
            <div key={d.slug} data-reveal="" style={{ ["--delay" as string]: `${i * 70}ms` }}>
              <DeviceTile device={d} badge={i < 3 ? "NEW" : undefined} />
            </div>
          ))}
        </div>
      </Panel>

      <LeaderboardAd className="my-0" />

      {/* ===== Main + sidebar ===== */}
      <div className="grid gap-6 lg:grid-cols-3 items-start">
        <div className="lg:col-span-2 space-y-6">
          <Panel>
            {articles.length > 0 ? (
              <>
                <SectionTitle icon={Icons.news} href="/news">Latest news</SectionTitle>
                <div className="divide-y divide-border">
                  {articles.slice(0, 6).map((a) => <ArticleRow key={a.slug} article={a} />)}
                </div>
              </>
            ) : (
              <>
                <SectionTitle icon={Icons.news} href="/phones">Latest specs</SectionTitle>
                <div className="divide-y divide-border">
                  {devices.slice(0, 6).map((d) => (
                    <DeviceRow key={d.slug} device={d} meta={`${d.highlights.chip} · ${d.highlights.battery}`} />
                  ))}
                </div>
              </>
            )}
          </Panel>

          <InContentAd className="my-0" />

          <Panel>
            <SectionTitle icon={Icons.compare} href="/compare">Popular comparisons</SectionTitle>
            <div className="grid gap-4 sm:grid-cols-2">
              {(hotPairs.length ? hotPairs : pairs).slice(0, 4).map((p) => (
                <CompareCard key={p.slug} a={p.a} b={p.b} slug={p.slug} />
              ))}
            </div>
          </Panel>

          <InContentAd className="my-0" />

          {categories
            .filter((c) => c.id !== "phones")
            .map((c) => {
              const list = devicesIn(c.id).slice(0, 2);
              if (!list.length) return null;
              return (
                <Panel key={c.id}>
                  <SectionTitle icon={Icons.star} href={c.path}>Latest {c.label.toLowerCase()}</SectionTitle>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {list.map((d) => <DeviceCard key={d.slug} device={d} />)}
                  </div>
                </Panel>
              );
            })}

          <NativeAd />
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:self-stretch">
          <Panel>
            <SectionTitle icon={Icons.fire} href="/compare">Trending now</SectionTitle>
            <ol className="space-y-3">
              {(hotPairs.length ? hotPairs : pairs).slice(4, 9).map((p, i) => (
                <li key={p.slug}>
                  <Link href={`/compare/${p.slug}`} className="group flex gap-3 items-start">
                    <span className="font-heading text-2xl font-extrabold leading-none text-accent/90 w-8 transition-transform group-hover:scale-110">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-semibold leading-snug group-hover:text-accent transition-colors">
                      {p.a.name} vs {p.b.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </Panel>

          {valuePhones.length > 0 && (
            <Panel>
              <SectionTitle icon={Icons.tag} href="/best/best-phones-under-800">Best value phones</SectionTitle>
              <div className="divide-y divide-border">
                {valuePhones.map((d) => <DeviceRow key={d.slug} device={d} meta={`${pkPrice(d)?.text ?? `$${d.priceUsd}`} · ${d.highlights.chip}`} />)}
              </div>
            </Panel>
          )}

          <Panel>
            <SectionTitle icon={Icons.grid}>Browse</SectionTitle>
            <div className="grid grid-cols-2 gap-2">
              {[...categories.map((c) => ({ href: c.path, label: c.label })), { href: "/leaks", label: "Leaks" }, ...bestLists.slice(0, 2).map((b) => ({ href: `/best/${b.slug}`, label: b.title.replace(/^Best /, "") }))].map((c) => (
                <Link key={c.href} href={c.href} className="btn rounded-md bg-chip px-2 py-2 text-center text-xs font-semibold hover:bg-accent hover:text-white">
                  {c.label}
                </Link>
              ))}
            </div>
          </Panel>

          <RectangleAd className="my-0" />
          <SkyscraperAd short />
        </aside>
      </div>

      {/* ===== Leak trackers ===== */}
      {leaks.length > 0 && (
        <Panel>
          <SectionTitle icon={Icons.fire} href="/leaks">Leak trackers</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {leaks.slice(0, 6).map((l) => (
              <Link key={l.slug} href={`/leaks/${l.slug}`} className="lift block rounded-lg border border-border p-4">
                <Kicker>{l.brand} · expected {l.expectedDate}</Kicker>
                <p className="font-semibold">{l.name}</p>
                <p className="mt-1 text-sm text-muted line-clamp-2">{l.summary}</p>
              </Link>
            ))}
          </div>
        </Panel>
      )}

      <InContentAd className="my-0" />

      {/* ===== Buying guides ===== */}
      <Panel>
        <SectionTitle icon={Icons.star} href="/best">Buying guides</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {bestLists.map((b, i) => (
            <Link
              key={b.slug}
              href={`/best/${b.slug}`}
              data-reveal=""
              style={{ ["--delay" as string]: `${i * 60}ms` }}
              className="lift group block rounded-lg border border-border p-4"
            >
              <span className="inline-block rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">Guide</span>
              <p className="mt-2 font-semibold group-hover:text-accent transition-colors">{b.title}</p>
              <p className="mt-1 text-xs text-muted line-clamp-2">{b.description}</p>
            </Link>
          ))}
        </div>
      </Panel>
    </div>
  );
}
