import type { Metadata } from "next";
import Link from "next/link";
import { StaticPage } from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact the ${site.name} team with tips, corrections or business enquiries.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <StaticPage title="Contact us" path="/contact" description="Tips, corrections and business enquiries: we read every message.">
      <p>We read every message. The details below help us deal with yours faster.</p>
      <h2>Report a mistake</h2>
      <p>
        Send the page link, what is wrong and, if you can, a link to the correct information. If we got it wrong, we fix the page.
      </p>
      <h2>Send a tip or leak</h2>
      <p>
        Tell us where the information or photo came from. We label unconfirmed information as a rumor and link its source.
      </p>
      <h2>Prices in Pakistan</h2>
      <p>
        If you see a different PTA-approved price, tell us the shop, the city, the storage size and the date. We do not sell phones
        and we cannot register a device or pay PTA tax for you. Our{" "}
        <Link href="/news/how-to-register-phone-with-pta-step-by-step">PTA registration guide</Link> explains how to do it yourself.
      </p>
      <h2>Advertising and business</h2>
      <p>
        Brands can contact us, but nobody can pay for a better verdict. See our <Link href="/editorial-policy">editorial policy</Link>.
      </p>
      <h2>Email</h2>
      <p>
        Email: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
      </p>
    </StaticPage>
  );
}
