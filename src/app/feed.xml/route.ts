import { allArticles } from "@/lib/articles";
import { absoluteUrl, site } from "@/lib/site";

/** RSS feed: lets news readers and aggregators pick up new articles automatically. */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = allArticles()
    .slice(0, 50)
    .map(
      (a) => `<item>
  <title>${esc(a.title)}</title>
  <link>${absoluteUrl(`/news/${a.slug}`)}</link>
  <guid>${absoluteUrl(`/news/${a.slug}`)}</guid>
  <pubDate>${new Date(`${a.date}T00:00:00Z`).toUTCString()}</pubDate>
  <description>${esc(a.description)}</description>
</item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${esc(site.name)}</title>
<link>${site.url}</link>
<description>${esc(site.description)}</description>
${items}
</channel></rss>`;

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
