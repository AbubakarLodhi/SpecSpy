// Tells Bing, Yandex and other IndexNow search engines about new or changed pages.
// Usage (after the deploy is live):
//   npm run indexnow                 -> submits every URL in the live sitemap
//   npm run indexnow -- /leaks/foo   -> submits only the given paths or URLs
const HOST = "specspy.live";
const KEY = "42e4e5878264c17e69b4060e6e2a329c"; // must match public/<KEY>.txt
const SITE = `https://${HOST}`;

async function sitemapUrls() {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const args = process.argv.slice(2);
const urlList = args.length
  ? args.map((a) => (a.startsWith("http") ? a : SITE + (a.startsWith("/") ? a : `/${a}`)))
  : await sitemapUrls();

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URL(s) -> HTTP ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.log(await res.text());
  process.exit(1);
}
