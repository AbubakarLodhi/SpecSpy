/**
 * Currencies the site can show prices in, plus the rules for converting
 * and formatting them. Shared by the server (rates) and the browser (display).
 *
 * Exact prices: the official Pakistan price (PKR) and the US launch price (USD).
 * Every other currency is a conversion of the US launch price and is always shown with "≈".
 */

export type Currency = { code: string; name: string; flag: string };

/** Order = order in the currency menu. */
export const currencies: Currency[] = [
  { code: "PKR", name: "Pakistani rupee", flag: "🇵🇰" },
  { code: "USD", name: "US dollar", flag: "🇺🇸" },
  { code: "GBP", name: "British pound", flag: "🇬🇧" },
  { code: "EUR", name: "Euro", flag: "🇪🇺" },
  { code: "AED", name: "UAE dirham", flag: "🇦🇪" },
  { code: "SAR", name: "Saudi riyal", flag: "🇸🇦" },
  { code: "QAR", name: "Qatari riyal", flag: "🇶🇦" },
  { code: "OMR", name: "Omani rial", flag: "🇴🇲" },
  { code: "BHD", name: "Bahraini dinar", flag: "🇧🇭" },
  { code: "INR", name: "Indian rupee", flag: "🇮🇳" },
  { code: "CAD", name: "Canadian dollar", flag: "🇨🇦" },
  { code: "AUD", name: "Australian dollar", flag: "🇦🇺" },
  { code: "NZD", name: "New Zealand dollar", flag: "🇳🇿" },
  { code: "SGD", name: "Singapore dollar", flag: "🇸🇬" },
  { code: "MYR", name: "Malaysian ringgit", flag: "🇲🇾" },
  { code: "TRY", name: "Turkish lira", flag: "🇹🇷" },
  { code: "CHF", name: "Swiss franc", flag: "🇨🇭" },
  { code: "SEK", name: "Swedish krona", flag: "🇸🇪" },
  { code: "NOK", name: "Norwegian krone", flag: "🇳🇴" },
  { code: "DKK", name: "Danish krone", flag: "🇩🇰" },
  { code: "PLN", name: "Polish złoty", flag: "🇵🇱" },
  { code: "CZK", name: "Czech koruna", flag: "🇨🇿" },
  { code: "HUF", name: "Hungarian forint", flag: "🇭🇺" },
  { code: "RON", name: "Romanian leu", flag: "🇷🇴" },
  { code: "JPY", name: "Japanese yen", flag: "🇯🇵" },
  { code: "CNY", name: "Chinese yuan", flag: "🇨🇳" },
  { code: "HKD", name: "Hong Kong dollar", flag: "🇭🇰" },
  { code: "KRW", name: "South Korean won", flag: "🇰🇷" },
  { code: "IDR", name: "Indonesian rupiah", flag: "🇮🇩" },
  { code: "PHP", name: "Philippine peso", flag: "🇵🇭" },
  { code: "THB", name: "Thai baht", flag: "🇹🇭" },
  { code: "ZAR", name: "South African rand", flag: "🇿🇦" },
  { code: "ILS", name: "Israeli shekel", flag: "🇮🇱" },
  { code: "BRL", name: "Brazilian real", flag: "🇧🇷" },
  { code: "MXN", name: "Mexican peso", flag: "🇲🇽" },
];

export const currencyByCode = Object.fromEntries(currencies.map((c) => [c.code, c])) as Record<string, Currency>;

const euro = ["AT", "BE", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK"];

/** Visitor's country (ISO 3166-1 alpha-2) → currency. Countries not listed get USD. */
const countryToCurrency: Record<string, string> = {
  PK: "PKR", US: "USD", GB: "GBP", AE: "AED", SA: "SAR", QA: "QAR", OM: "OMR", BH: "BHD",
  IN: "INR", CA: "CAD", AU: "AUD", NZ: "NZD", SG: "SGD", MY: "MYR", TR: "TRY", CH: "CHF",
  SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", JP: "JPY",
  CN: "CNY", HK: "HKD", KR: "KRW", ID: "IDR", PH: "PHP", TH: "THB", ZA: "ZAR", IL: "ILS",
  BR: "BRL", MX: "MXN",
  ...Object.fromEntries(euro.map((c) => [c, "EUR"])),
};

export function currencyForCountry(country: string | null | undefined): string {
  if (!country) return "PKR";
  return countryToCurrency[country.toUpperCase()] ?? "USD";
}

/** Units of each currency per 1 US dollar, and the date of the rates. */
export type Rates = { date: string; perUsd: Record<string, number> };

/** Everything needed to show a device's price in any currency (serialisable). */
export type PriceInfo = {
  /** Official or approximate Pakistan price text, e.g. "Rs 390,999" or "≈ Rs 554,000" */
  pkText?: string;
  pkAmount?: number;
  pkOfficial?: boolean;
  pkNote?: string;
  /** Official US launch price */
  usd?: number;
};

/** Round converted prices so they don't look more precise than they are. */
function roundEstimate(v: number) {
  const step = v >= 100000 ? 1000 : v >= 10000 ? 100 : v >= 1000 ? 10 : 1;
  return Math.round(v / step) * step;
}

export function formatMoney(amount: number, code: string, exact = false): string {
  if (code === "PKR") return `Rs ${Math.round(amount).toLocaleString("en-US")}`;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: code,
    minimumFractionDigits: 0,
    maximumFractionDigits: exact ? 2 : 0,
  }).format(amount);
}

export type LocalPrice = {
  /** Main price text, e.g. "≈ £923" */
  text: string;
  /** Short label, e.g. "Price in Pakistan", "US launch price", "Approx. price (GBP)" */
  label: string;
  approx: boolean;
  official: boolean;
  /** Secondary line: the price in another currency */
  sub?: string;
  /** Explanation for a tooltip */
  note: string;
};

/** Work out how to show a device's price in the chosen currency. Null when no price is known. */
export function localPrice(info: PriceInfo, code: string, rates: Rates): LocalPrice | null {
  const usdText = info.usd != null ? formatMoney(info.usd, "USD", true) : undefined;
  const pkr = rates.perUsd.PKR;

  if (code === "PKR") {
    if (info.pkText) {
      return {
        text: info.pkText,
        label: "Price in Pakistan",
        approx: !info.pkOfficial,
        official: !!info.pkOfficial,
        sub: usdText ? `US ${usdText}` : undefined,
        note: info.pkNote ?? "",
      };
    }
    if (usdText) return { text: usdText, label: "US launch price", approx: false, official: true, note: "Official US launch price" };
    return null;
  }

  if (code === "USD") {
    if (usdText) {
      return {
        text: usdText,
        label: "US launch price",
        approx: false,
        official: true,
        sub: info.pkText ? `${info.pkText} in Pakistan` : undefined,
        note: "Official US launch price",
      };
    }
    if (info.pkAmount && pkr) {
      return {
        text: `≈ ${formatMoney(roundEstimate(info.pkAmount / pkr), "USD")}`,
        label: "Approx. price (USD)",
        approx: true,
        official: false,
        sub: info.pkText ? `${info.pkText} in Pakistan` : undefined,
        note: `Converted from the Pakistan price at Rs ${pkr}/$`,
      };
    }
    return null;
  }

  const rate = rates.perUsd[code];
  const baseUsd = info.usd ?? (info.pkAmount && pkr ? info.pkAmount / pkr : undefined);
  if (!rate || baseUsd == null) return null;
  return {
    text: `≈ ${formatMoney(roundEstimate(baseUsd * rate), code)}`,
    label: `Approx. price (${code})`,
    approx: true,
    official: false,
    sub: usdText ? `US ${usdText}` : info.pkText,
    note: `Converted from the ${info.usd != null ? "US launch price" : "Pakistan price"} at ${rates.date} exchange rates. Local shop prices may differ.`,
  };
}
