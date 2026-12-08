import { headers } from "next/headers";

/**
 * Returns the visitor's country code so the site can show prices in their currency.
 * Vercel adds the `x-vercel-ip-country` header to every request (e.g. "PK", "GB").
 * Only the 2-letter country is returned; nothing is stored.
 */
export async function GET() {
  const h = await headers();
  const raw = h.get("x-vercel-ip-country") ?? "";
  const country = /^[A-Z]{2}$/.test(raw) ? raw : "";
  return Response.json({ country }, { headers: { "Cache-Control": "private, no-store" } });
}
