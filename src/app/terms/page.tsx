import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage } from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms for using ${site.name}: how you may use our specs, comparisons, leak trackers and articles.`,
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <StaticPage title="Terms of Use" path="/terms" description="The rules for using this website.">
      <p><em>Last updated: December 12, 2026</em></p>
      <p>
        By using {site.name} ({site.url}) you agree to these terms. If you do not agree, please do not use the site.
      </p>
      <h2>Using our content</h2>
      <p>
        You may read, share links to and quote short parts of our articles for personal, non-commercial use, with a link back to
        the original page. You may not copy whole articles, spec tables or comparisons, republish them, or scrape the site
        automatically without our written permission.
      </p>
      <h2>Accuracy</h2>
      <p>
        We check specifications and prices against official manufacturer sources, and we label leaks and rumours clearly. Products,
        prices and availability change, so the information is provided &quot;as is&quot; without warranties. Always confirm details
        with the manufacturer or seller before you buy. See our <Link href="/disclaimer">Disclaimer</Link> for more.
      </p>
      <h2>Advertising and links</h2>
      <p>
        {site.name} is free to use and is supported by ads from third-party partners, including Google AdSense. We are not
        responsible for the content of ads or of external websites we link to, such as the sources of leaks. How advertising
        partners use cookies is explained in our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
      <h2>Trademarks</h2>
      <p>
        Product names, logos and images belong to their owners and are used for identification and editorial coverage, with
        credit. {site.name} is independent and not affiliated with or endorsed by any manufacturer.
      </p>
      <h2>Acceptable use</h2>
      <p>
        Do not try to disrupt the site, access it in ways that put an unreasonable load on it, or use it for anything unlawful.
      </p>
      <h2>Liability</h2>
      <p>
        To the extent the law allows, {site.name} is not liable for any loss resulting from using the site or relying on its content.
      </p>
      <h2>Changes and contact</h2>
      <p>
        We may update these terms; the date above shows the latest version. Questions? <Link href="/contact">Contact us</Link>.
      </p>
    </StaticPage>
  );
}
