import type { MetadataRoute } from "next";
import { allComparisons, allDevices, bestLists, isFeaturedComparison } from "@/lib/devices";
import { allArticles } from "@/lib/articles";
import { leaks } from "@/data/leaks";
import { getGuide } from "@/lib/guides";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["/", "/news", "/leaks", "/phones", "/laptops", "/watches", "/compare", "/best", "/about", "/editorial-policy", "/contact", "/privacy-policy", "/terms", "/disclaimer"];
  return [
    ...staticPages.map((p) => ({ url: absoluteUrl(p), changeFrequency: "daily" as const, priority: p === "/" ? 1 : 0.8 })),
    ...allArticles().map((a) => ({ url: absoluteUrl(`/news/${a.slug}`), lastModified: a.updated ?? a.date, priority: 0.8 })),
    ...leaks.map((l) => ({ url: absoluteUrl(`/leaks/${l.slug}`), lastModified: l.updatedAt, changeFrequency: "daily" as const, priority: 0.9 })),
    ...allDevices().map((d) => ({ url: absoluteUrl(`/specs/${d.slug}`), lastModified: getGuide("specs", d.slug)?.updated, priority: 0.7 })),
    ...allComparisons().filter((p) => isFeaturedComparison(p.slug)).map((p) => ({ url: absoluteUrl(`/compare/${p.slug}`), lastModified: getGuide("compare", p.slug)?.updated, priority: 0.6 })),
    ...bestLists.map((b) => ({ url: absoluteUrl(`/best/${b.slug}`), changeFrequency: "weekly" as const, priority: 0.7 })),
  ];
}
