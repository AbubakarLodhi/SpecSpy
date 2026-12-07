# SpecSpy

Specs, leaks, comparisons and news for phones, laptops and smartwatches.
Built with Next.js 16 + Tailwind. Every page is pre-built as static HTML, so the site is fast and cheap to host.

## Run it on your computer

```bash
npm install
npm run dev -- -p 3005
```

Open http://localhost:3005. In development, grey boxes show where ads will go, and draft articles are visible.

## Adding content

| What | Where | Result |
|---|---|---|
| A device (phone/laptop/watch) | `src/data/devices.ts` | Spec page `/specs/<slug>`, all comparison pages with other devices in the same category, "best" lists, sitemap |
| A leak tracker | `src/data/leaks.ts` (template inside) | `/leaks/<slug>` with a confidence label on each rumor, timeline, countdown |
| A news article / guide | New `.md` file in `content/news/` (see the example) | `/news/<file-name>` with article schema, RSS feed, sitemap |
| A "best" list | `bestLists` in `src/lib/devices.ts` | `/best/<slug>` |

Content rules that keep Google happy:
- Write in your own words. Never copy articles from other sites.
- For leaks, always credit and link the original source.
- Use official press images from brand newsrooms, not photos taken from other sites.

## Pages

`/` · `/news` · `/leaks` · `/phones` · `/laptops` · `/watches` · `/specs/[slug]` · `/compare` · `/compare/[a]-vs-[b]` · `/best` · `/best/[slug]` · `/search` · `/about` · `/contact` · `/privacy-policy` · `/disclaimer` · `/sitemap.xml` · `/robots.txt` · `/feed.xml`

## SEO already built in

- Unique title, description and canonical URL on every page
- JSON-LD structured data: Product + FAQ (specs), NewsArticle (news/leaks), ItemList (best lists), BreadcrumbList (everywhere), WebSite search box
- `sitemap.xml`, `robots.txt`, RSS feed, Open Graph share image
- Comparison URLs are canonical: `/compare/b-vs-a` redirects to `/compare/a-vs-b`, so Google doesn't see duplicates

## Going live (checklist)

1. Buy the domain, then deploy (Vercel is easiest: import the folder from GitHub).
2. Copy `.env.example` to `.env.local` and add the same variables in the hosting dashboard. Set `NEXT_PUBLIC_SITE_URL` to your real domain.
3. **Google Search Console**: add the domain, choose the "HTML tag" method, put the code in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, verify, then submit `https://yourdomain.com/sitemap.xml`.
4. **Adsterra**: add the site as a publisher, create the ad units, paste their keys or URLs into the `NEXT_PUBLIC_ADSTERRA_*` variables, and redeploy. Recommended units: 728×90 + 320×50 banners, a 300×250 banner, one Native Banner, and the Social Bar. Avoid popunders at first, because they drive readers away.
