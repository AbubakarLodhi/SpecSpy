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
      <p><em>Last updated: December 30, 2026</em></p>
      <p>
        This policy explains what information {site.name} ({site.url}) collects when you visit the site and how it is used.
      </p>
      <h2>Information we collect</h2>
      <p>
        We do not ask you to create an account and we do not collect your name or address. Like most websites, our hosting
        provider automatically records basic technical information such as your IP address, browser type and the pages you visit.
        If you email us, we keep your email so we can reply.
      </p>
      <p>
        To show prices in your local currency, the site checks which country your visit comes from, based on your IP address. We
        do not store that country. If you pick a currency yourself, your choice is saved only in your own browser.
      </p>
      <h2>Cookies and advertising</h2>
      <p>
        We show ads from third-party advertising partners, including Adsterra. These partners may use cookies, web beacons
        and similar technologies to show ads, limit how often you see them and measure their performance. They may collect
        information such as your IP address, device type, browser and approximate location. Their use of this information is
        governed by their own privacy policies. You can read{" "}
        <a href="https://adsterra.com/privacy-policy-managed/" target="_blank" rel="noopener noreferrer">Adsterra&apos;s privacy policy here</a>.
      </p>
      <p>
        We also work with Google AdSense. When Google ads are shown, third-party vendors, including Google, use cookies to show ads based on your visits to this site and
        other sites on the internet. Google&apos;s use of advertising cookies lets it and its partners serve ads to you based on
        those visits. You can opt out of personalised advertising in{" "}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google&apos;s Ads Settings</a>, and read how
        Google uses data from sites that use its services at{" "}
        <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
          policies.google.com/technologies/partner-sites
        </a>
        . You can also opt out of some third-party vendors&apos; personalised ads at{" "}
        <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">aboutads.info</a>.
      </p>
      <p>
        You can block or delete cookies in your browser settings. Doing so may affect how some ads are shown.
      </p>
      <h2>Analytics</h2>
      <p>
        We use Vercel Web Analytics to understand which pages are popular. It collects anonymous, aggregated usage data and
        does not use cookies.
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
