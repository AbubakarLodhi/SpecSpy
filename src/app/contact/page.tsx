import type { Metadata } from "next";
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
      <p>We read every message. Email us for:</p>
      <ul>
        <li>News tips and leaks</li>
        <li>Corrections to specs or articles</li>
        <li>Advertising and business enquiries</li>
      </ul>
      <p>
        Email: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
      </p>
    </StaticPage>
  );
}
