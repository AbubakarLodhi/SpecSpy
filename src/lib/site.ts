export const site = {
  name: "SpecSpy",
  tagline: "Specs, leaks & tech news for phones, laptops and watches",
  description:
    "SpecSpy tracks the latest phones, laptops and smartwatches: full specs, side-by-side comparisons, leaks, rumors and launch dates.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://specspy.live").replace(/\/$/, ""),
  /** Shown as the author of articles and guides, and on the About page. */
  author: "Abubakar Khan Lodhi",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "a.blodhi000@gmail.com",
};

export function absoluteUrl(path: string) {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
