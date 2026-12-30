import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { site } from "./site";

/**
 * Articles live in /content/news/*.md with frontmatter:
 *
 * ---
 * title: "Headline"
 * description: "1–2 sentence summary for Google (≈150 characters)"
 * date: "2026-12-06"
 * updated: "2026-12-07"        # optional
 * type: "news"                 # news | leak | guide | review
 * devices: ["samsung-galaxy-s25-ultra"]   # optional, links spec pages
 * author: "Abubakar Khan Lodhi"   # optional, defaults to site.author
 * draft: false                 # true = hidden on the live site
 * ---
 */
export type ArticleType = "news" | "leak" | "guide" | "review";

export type Article = {
  slug: string;
  title: string;
  /** Optional shorter title for search results (≤60 chars). */
  seoTitle?: string;
  description: string;
  date: string;
  updated?: string;
  type: ArticleType;
  devices: string[];
  author: string;
  html: string;
  readingMinutes: number;
};

export const articleTypeLabel: Record<ArticleType, string> = {
  news: "News",
  leak: "Leak",
  guide: "Guide",
  review: "Review",
};

const dir = path.join(process.cwd(), "content", "news");

function load(): Article[] {
  if (!fs.existsSync(dir)) return [];
  const showDrafts = process.env.NODE_ENV !== "production";
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file): Article | null => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      if (data.draft && !showDrafts) return null;
      const words = content.split(/\s+/).length;
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title),
        seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
        description: String(data.description ?? ""),
        date: String(data.date),
        updated: data.updated ? String(data.updated) : undefined,
        type: (data.type ?? "news") as ArticleType,
        devices: (data.devices ?? []) as string[],
        author: String(data.author ?? site.author),
        html: marked.parse(content, { async: false }) as string,
        readingMinutes: Math.max(1, Math.round(words / 220)),
      };
    })
    .filter((a): a is Article => a !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

let cache: Article[] | null = null;
export function allArticles() {
  return (cache ??= load());
}

export function getArticle(slug: string) {
  return allArticles().find((a) => a.slug === slug);
}

export function articlesForDevice(slug: string) {
  return allArticles().filter((a) => a.devices.includes(slug));
}
