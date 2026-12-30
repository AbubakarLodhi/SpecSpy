import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage } from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: `How ${site.name} researches specs, prices, leaks and buying advice, how we use AI tools, and how we correct mistakes.`,
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicy() {
  return (
    <StaticPage title="Editorial policy" path="/editorial-policy" description="Where our information comes from, and what we do when we get it wrong.">
      <h2>Specs</h2>
      <p>
        We check specs against the manufacturer&apos;s own product pages, support pages and press releases. Some figures are never
        published by the maker. Apple, for example, does not list an iPhone&apos;s RAM or battery capacity. When we show a figure like
        that, it comes from other reporting and can be less certain.
      </p>
      <h2>Prices in Pakistan</h2>
      <p>
        We use the brand&apos;s Pakistan store when it lists a price. If it does not, we may use a named Pakistani shop or price site,
        or convert the US launch price. Converted prices are marked as approximate and do not include PTA tax or the seller&apos;s profit.
      </p>
      <h2>Leaks</h2>
      <p>
        Each leaked detail is marked <em>rumor</em>, <em>likely</em> or <em>confirmed</em>, with a link to the source. &quot;Confirmed&quot;
        means the company itself has said it. When a leak turns out to be wrong, we correct the tracker.
      </p>
      <h2>Comparisons and buying advice</h2>
      <p>
        Our advice is based on published specs, prices and reviews by others, which we link. We have not tested the devices ourselves
        unless a page clearly says so. We look at what matters in Pakistan: PTA status, local warranty, repairs and the real cost.
      </p>
      <h2>How we use AI tools</h2>
      <p>
        We use AI tools to help with research, drafting and checking. {site.name} is responsible for everything published here,
        whichever tools were used, and we fix errors when we find them or when readers report them.
      </p>
      <h2>Corrections and updates</h2>
      <p>
        Articles show the date they were published and, if we changed something, the date they were updated. To report a mistake,{" "}
        <Link href="/contact">contact us</Link> with the page link.
      </p>
      <h2>Ads and independence</h2>
      <p>
        Ads pay for the site. Advertisers do not choose what we cover, see it before it is published or influence a verdict. Ads are
        labelled &quot;Advertisement&quot;.
      </p>
    </StaticPage>
  );
}
