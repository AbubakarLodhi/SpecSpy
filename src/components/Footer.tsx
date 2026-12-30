import Link from "next/link";
import { site } from "@/lib/site";
import { bestLists, categories } from "@/lib/devices";
import { Logo } from "./Header";

const linkCls = "inline-block py-1 transition hover:text-white hover:translate-x-1";

export function Footer() {
  return (
    <footer className="mt-10 bg-navy text-gray-400 text-sm">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 leading-relaxed">{site.description}</p>
        </div>
        <div>
          <h2 className="text-white text-sm font-bold uppercase tracking-wide mb-3">Quick links</h2>
          <ul>
            <li><Link href="/news" className={linkCls}>Latest news</Link></li>
            <li><Link href="/leaks" className={linkCls}>Leaks & upcoming</Link></li>
            <li><Link href="/compare" className={linkCls}>Compare devices</Link></li>
            <li><Link href="/about" className={linkCls}>About us</Link></li>
            <li><Link href="/contact" className={linkCls}>Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-white text-sm font-bold uppercase tracking-wide mb-3">Categories</h2>
          <ul>
            {categories.map((c) => (
              <li key={c.id}><Link href={c.path} className={linkCls}>{c.label}</Link></li>
            ))}
            {bestLists.slice(0, 3).map((b) => (
              <li key={b.slug}><Link href={`/best/${b.slug}`} className={linkCls}>{b.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-white text-sm font-bold uppercase tracking-wide mb-3">Got a tip?</h2>
          <p>Heard about a leak or spotted a wrong spec? We read every message.</p>
          <Link href="/contact" className="btn mt-4 inline-block rounded-md bg-accent px-4 py-2 font-semibold text-white">
            Send us a tip
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col sm:flex-row gap-2 justify-between text-xs">
          <p>
            © {site.name}. Specs come from official sources and may change.
          </p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/about" className="hover:text-white">About</Link>
            <Link href="/editorial-policy" className="hover:text-white">Editorial policy</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
