import type { Metadata } from "next";
import { StaticPage } from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Disclaimer for specifications, prices and leaks published on ${site.name}.`,
  alternates: { canonical: "/disclaimer" },
};

export default function Disclaimer() {
  return (
    <StaticPage title="Disclaimer" path="/disclaimer" description="How to read our specs, prices and leak coverage.">
      <p>
        The information on {site.name} is for general information only. We try hard to keep specifications and prices accurate,
        but manufacturers change them and regional models can differ. Always check the official manufacturer website before buying.
      </p>
      <h2>Leaks and rumors</h2>
      <p>
        Leaks and rumors about unreleased products are unconfirmed by definition. We label each one with a confidence level and
        link the original source, but final products may be different.
      </p>
      <h2>Trademarks</h2>
      <p>
        Product names, logos and brands are the property of their respective owners. {site.name} is an independent website and is
        not affiliated with or endorsed by any manufacturer mentioned.
      </p>
      <h2>Advertising</h2>
      <p>This site shows ads from third-party partners, including Google AdSense. Ads are labelled and do not influence our specs, comparisons or verdicts.</p>
    </StaticPage>
  );
}
