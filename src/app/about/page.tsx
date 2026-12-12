import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage } from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${site.name}: who we are, how we check phone, laptop and smartwatch specs against official sources, and how we cover leaks, prices and news.`,
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <StaticPage title="About SpecSpy" path="/about" description="Honest specs, clear comparisons and every leak in one place.">
      <p>
        {site.name} helps you understand phones, laptops and smartwatches before you buy. We publish full spec sheets,
        side-by-side comparisons, buying guides, and trackers that follow every leak about upcoming devices.
      </p>
      <h2>How we work</h2>
      <ul>
        <li><strong>Specs</strong> come from official manufacturer pages and press releases. We update them when brands change them.</li>
        <li><strong>Leaks and rumors</strong> are always labelled as <em>rumor</em>, <em>likely</em> or <em>confirmed</em>, and we link the original source.</li>
        <li><strong>Comparisons and verdicts</strong> are based on the published specifications, so you can see exactly why we say one device beats another.</li>
      </ul>
      <h2>Who we are</h2>
      <p>
        {site.name} is an independent tech site run by a small team based in Pakistan. We focus on what buyers in Pakistan need:
        official specs, prices in rupees where brands publish them, and honest comparisons of the phones, laptops and watches
        people are actually choosing between.
      </p>
      <h2>Advertising and independence</h2>
      <p>
        The site is free and is supported by advertising, including Google AdSense and other ad partners. Ads are always
        labelled &quot;Advertisement&quot;. Advertisers and brands do not pay for coverage and have no say in our specs,
        comparisons or verdicts. Read more in our <Link href="/privacy-policy">Privacy Policy</Link> and{" "}
        <Link href="/terms">Terms of Use</Link>.
      </p>
      <h2>Corrections</h2>
      <p>
        Spotted a mistake? Please <Link href="/contact">contact us</Link> and we&apos;ll fix it quickly.
      </p>
    </StaticPage>
  );
}
