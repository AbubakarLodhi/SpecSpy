import type { Metadata } from "next";
import { StaticPage } from "@/components/StaticPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles your data, cookies and third-party advertising.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function Privacy() {
  return (
    <StaticPage title="Privacy Policy" path="/privacy-policy" description="What we collect, how ads work on this site, and your choices.">
      <p><em>Last updated: December 6, 2026</em></p>
      <p>
        This policy explains what information {site.name} ({site.url}) collects when you visit the site and how it is used.
      </p>
      <h2>Information we collect</h2>
      <p>
        We do not ask you to create an account and we do not collect your name or address. Like most websites, our hosting
        provider automatically records basic technical information such as your IP address, browser type and the pages you visit.
        If you email us, we keep your email so we can reply.
      </p>
      <h2>Cookies and advertising</h2>
      <p>
        We show ads from third-party advertising partners, including Adsterra. These partners may use cookies, web beacons
        and similar technologies to show ads, limit how often you see them and measure their performance. They may collect
        information such as your IP address, device type, browser and approximate location. Their use of this information is
        governed by their own privacy policies.
      </p>
      <p>
        You can block or delete cookies in your browser settings. Doing so may affect how some ads are shown.
      </p>
      <h2>Analytics</h2>
      <p>
        We may use analytics tools to understand which pages are popular. These tools collect anonymous usage data.
      </p>
      <h2>External links</h2>
      <p>Our articles link to other websites, such as the sources of leaks. We are not responsible for their content or privacy practices.</p>
      <h2>Children</h2>
      <p>{site.name} is not directed at children under 13, and we do not knowingly collect their information.</p>
      <h2>Your rights</h2>
      <p>
        Depending on where you live (for example under the GDPR or CCPA), you may have the right to access or delete data about
        you. Contact us at <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>
      <h2>Changes</h2>
      <p>We may update this policy. Changes are posted on this page with a new date.</p>
    </StaticPage>
  );
}
