import Link from "next/link";
import { CurrencySwitcher } from "./currency/CurrencySwitcher";
import { allDevices, fullName } from "@/lib/devices";
import { allArticles } from "@/lib/articles";
import { leaks } from "@/data/leaks";
import { site } from "@/lib/site";

const nav = [
  { href: "/phones", label: "Mobiles" },
  { href: "/laptops", label: "Laptops" },
  { href: "/watches", label: "Wearables" },
  { href: "/leaks", label: "Leaks" },
  { href: "/compare", label: "Compare" },
  { href: "/best", label: "Best Picks" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`group flex items-center gap-2 text-xl font-extrabold font-heading ${light ? "text-white" : "text-heading"}`}>
      <span className="grid place-items-center w-8 h-8 rounded-md bg-accent text-white transition-transform duration-500 group-hover:rotate-[360deg]">
        <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
          <circle cx="11" cy="11" r="6" />
          <path d="M20 20l-4.5-4.5" strokeLinecap="round" />
        </svg>
      </span>
      <span>
        Spec<span className="text-accent">Spy</span>
      </span>
    </Link>
  );
}

/** Headlines for the scrolling "Latest" bar: newest articles, leak trackers and devices. */
function headlines() {
  const items = [
    ...allArticles().map((a) => ({ date: a.date, text: a.title, href: `/news/${a.slug}` })),
    ...leaks.map((l) => ({ date: l.updatedAt, text: `${l.name}: latest leaks`, href: `/leaks/${l.slug}` })),
    ...allDevices().map((d) => ({ date: d.releaseDate, text: `${fullName(d)} full specs: ${d.highlights.chip}, ${d.highlights.battery}`, href: `/specs/${d.slug}` })),
  ];
  return items.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
}

export function Header() {
  const news = headlines();
  return (
    <>
    <header>
      {/* Top strip */}
      <div className="hidden sm:block bg-navy text-gray-300 text-xs">
        <div className="mx-auto max-w-7xl px-4 h-8 flex items-center justify-between">
          <p>{site.tagline}</p>
          <div className="flex gap-4">
            <Link href="/leaks" className="hover:text-white">Leaks</Link>
            <Link href="/compare" className="hover:text-white">Compare</Link>
            <Link href="/contact" className="hover:text-white">Send a tip</Link>
          </div>
        </div>
      </div>

      {/* Logo + search */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center gap-2.5 sm:gap-8">
          <Logo />
          <form action="/search" className="min-w-0 flex-1 max-w-xl flex" role="search">
            <input
              name="q"
              type="search"
              placeholder="Search mobiles, laptops, watches…"
              aria-label="Search"
              className="min-w-0 flex-1 rounded-l-md border border-r-0 border-border bg-chip/60 px-3 py-2 text-sm outline-none transition focus:bg-white focus:border-accent"
            />
            <button type="submit" className="btn flex items-center gap-1.5 rounded-r-md bg-accent px-3 sm:px-4 text-sm font-semibold text-white">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>
          <CurrencySwitcher />
          <Link href="/compare" className="btn hidden md:inline-flex items-center gap-1.5 rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white">
            Compare phones
          </Link>
        </div>
      </div>

    </header>

      {/* Red category bar (stays on screen while scrolling) */}
      <nav className="sticky top-0 z-40 bg-accent shadow-md">
        <div className="mx-auto max-w-7xl px-2 sm:px-4 overflow-x-auto">
          <ul className="flex text-sm font-semibold text-white whitespace-nowrap">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="nav-link block px-3.5 py-2.5 hover:bg-black/10">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Latest headlines ticker */}
      {news.length > 0 && (
        <div className="bg-navy text-white text-sm">
          <div className="mx-auto max-w-7xl px-4 h-9 flex items-center gap-3">
            <span className="shrink-0 flex items-center gap-1.5 rounded bg-accent px-2 py-0.5 text-[11px] font-bold uppercase">
              <span className="relative w-1.5 h-1.5 rounded-full bg-white ping" />
              Latest
            </span>
            <div className="ticker relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]">
              <div className="ticker-track">
                {[...news, ...news].map((n, i) => (
                  <Link key={i} href={n.href} className="px-6 hover:text-accent transition-colors" tabIndex={i >= news.length ? -1 : undefined}>
                    {n.text}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
