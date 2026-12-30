import type { Guide } from "@/lib/guides";
import Link from "next/link";
import { formatDate, site } from "@/lib/site";

/** Hand-written buying advice for a spec, leak or compare page (see lib/guides.ts). */
export function GuideSection({ guide }: { guide: Guide }) {
  return (
    <section className="rounded-lg bg-surface p-5 shadow-sm sm:p-6">
      <h2 className="text-2xl font-bold tracking-tight">{guide.title}</h2>
      <p className="mb-4 mt-1 text-xs text-muted">By <Link href="/about" className="hover:text-accent hover:underline">{site.author}</Link> · Updated {formatDate(guide.updated)}</p>
      <div className="prose-article guide-article" dangerouslySetInnerHTML={{ __html: guide.html }} />
    </section>
  );
}
