import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/**
 * Optional hand-written advice shown on a spec, leak or compare page, on top of its data.
 * Files live in /content/guides/<specs|leaks|compare>/<slug>.md, where <slug> matches the page:
 *
 * ---
 * title: "Should you buy the Pixel 11 Pro in Pakistan?"
 * updated: "2026-12-26"
 * ---
 */
export type Guide = { title: string; updated: string; html: string };

export function getGuide(kind: "specs" | "leaks" | "compare", slug: string): Guide | null {
  const file = path.join(process.cwd(), "content", "guides", kind, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return {
    title: String(data.title),
    updated: String(data.updated),
    html: marked.parse(content, { async: false }) as string,
  };
}
