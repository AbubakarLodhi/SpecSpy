import Link from "next/link";
import { articleTypeLabel, type Article } from "@/lib/articles";
import { getDevice } from "@/lib/devices";
import { formatDate } from "@/lib/site";
import { Badge, Cover, Kicker } from "./Cover";

function articleCover(a: Article) {
  const d = a.devices.map(getDevice).find(Boolean);
  return { brand: d?.brand ?? "SpecSpy", category: d?.category ?? ("phones" as const), image: d?.image };
}

/** Card with cover, badge and title (like the design's "Expert reviews"). */
export function ArticleCard({ article }: { article: Article }) {
  const c = articleCover(article);
  return (
    <Link href={`/news/${article.slug}`} data-tilt="6" className="hover-img group relative block rounded-lg bg-surface shadow-sm overflow-hidden">
      <div className="relative">
        <Cover brand={c.brand} category={c.category} image={c.image} className="aspect-video" iconClass="w-1/4 h-1/4" />
        <span className="absolute top-2.5 left-2.5 pop-3d"><Badge>{articleTypeLabel[article.type]}</Badge></span>
      </div>
      <div className="p-4 pop-3d">
        <h3 className="font-semibold leading-snug group-hover:text-accent transition-colors">{article.title}</h3>
        <p className="mt-1.5 text-sm text-muted line-clamp-2">{article.description}</p>
        <p className="mt-3 text-xs text-muted">
          {formatDate(article.date)} · {article.readingMinutes} min read ·{" "}
          <span className="arrow-link font-semibold text-accent">Read <span aria-hidden>→</span></span>
        </p>
      </div>
    </Link>
  );
}

/** Compact row for lists ("Latest news"). */
export function ArticleRow({ article }: { article: Article }) {
  const c = articleCover(article);
  return (
    <Link href={`/news/${article.slug}`} className="hover-img group flex gap-3 py-3 first:pt-0 last:pb-0">
      <Cover brand={c.brand} category={c.category} image={c.image} className="shrink-0 w-20 h-14 rounded-md" iconClass="w-1/2 h-1/2" showBrand={false} sizes="160px" />
      <div className="min-w-0">
        <Kicker>{articleTypeLabel[article.type]}</Kicker>
        <p className="font-semibold text-sm leading-snug group-hover:text-accent transition-colors">{article.title}</p>
        <p className="mt-0.5 text-xs text-muted">{article.readingMinutes} min · {formatDate(article.date)}</p>
      </div>
    </Link>
  );
}
