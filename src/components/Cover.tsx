import Image from "next/image";
import Link from "next/link";
import type { Category, DeviceImage } from "@/data/types";
import { DeviceIcon } from "./DeviceIcon";

/**
 * Brand-coloured cover art used in place of a photo.
 * When you add real press images, render an <img> here instead.
 */
export const brandColors: Record<string, [string, string]> = {
  Apple: ["#1f2937", "#9ca3af"],
  Samsung: ["#0b1d51", "#3b82f6"],
  Google: ["#065f46", "#38bdf8"],
  OnePlus: ["#450a0a", "#e31e24"],
};
const fallback: [string, string] = ["#1a1a2e", "#4b5563"];
export const brandGradient = (brand: string) => {
  const [from, to] = brandColors[brand] ?? fallback;
  return `linear-gradient(135deg, ${from} 0%, ${to} 50%, ${from} 100%)`;
};

export function Cover({
  brand,
  category,
  image,
  className = "",
  iconClass = "w-1/3 h-1/3",
  showBrand = true,
  sizes = "(max-width: 640px) 100vw, 400px",
  priority = false,
}: {
  brand: string;
  category: Category;
  image?: DeviceImage;
  className?: string;
  iconClass?: string;
  showBrand?: boolean;
  sizes?: string;
  priority?: boolean;
}) {
  if (image) {
    return (
      <div className={`relative overflow-hidden ${image.fit === "contain" ? "bg-white" : "bg-[#f4f4f4]"} ${className}`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`cover-art ${image.fit === "contain" ? "object-contain p-[4%]" : "object-cover"}`}
        />
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden>
      <div className="cover-art cover-animated absolute inset-0 grid place-items-center" style={{ background: brandGradient(brand) }}>
        <DeviceIcon category={category} className={`${iconClass} text-white/35`} />
        {showBrand && (
          <span className="absolute top-2.5 right-3 text-[10px] font-bold uppercase tracking-widest text-white/50">{brand}</span>
        )}
      </div>
    </div>
  );
}

/** Red uppercase category label, as in the TechHub design. */
export function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-bold uppercase tracking-wide text-accent">{children}</p>;
}

/** Red pill badge (e.g. NEW, REVIEW). */
export function Badge({ children, tone = "red" }: { children: React.ReactNode; tone?: "red" | "green" | "blue" | "amber" | "dark" }) {
  const tones = {
    red: "bg-accent text-white",
    green: "bg-emerald-500 text-white",
    blue: "bg-blue-500 text-white",
    amber: "bg-amber-500 text-white",
    dark: "bg-navy text-white",
  };
  return (
    <span className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${tones[tone]}`}>
      {children}
    </span>
  );
}

/** Panel heading: red bar, icon, title, and an optional "View All" link. */
export function SectionTitle({
  children,
  href,
  icon,
  as: As = "h2",
}: {
  children: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <div className="flex items-center justify-between mb-4">
      <As className={`${As === "h1" ? "text-2xl sm:text-3xl" : "text-[15px]"} font-bold uppercase tracking-wide flex items-center gap-2`}>
        <span className="inline-block w-[3px] h-5 bg-accent rounded" />
        {icon && <span className="text-accent">{icon}</span>}
        {children}
      </As>
      {href && (
        <Link href={href} className="arrow-link text-xs font-semibold text-accent whitespace-nowrap">
          View All <span aria-hidden>›</span>
        </Link>
      )}
    </div>
  );
}

/** White rounded panel used for every content block. */
export function Panel({ children, className = "", reveal = true }: { children: React.ReactNode; className?: string; reveal?: boolean }) {
  return (
    <section data-reveal={reveal ? "" : undefined} className={`bg-surface rounded-lg shadow-sm p-4 sm:p-5 ${className}`}>
      {children}
    </section>
  );
}

/* Small inline icons used in section titles */
const icon = (d: string) => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
export const Icons = {
  trend: icon("M3 17l6-6 4 4 8-8M15 7h6v6"),
  news: icon("M4 5h13v14H6a2 2 0 01-2-2V5zM17 9h3v8a2 2 0 01-2 2M8 9h5M8 13h5"),
  star: icon("M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"),
  fire: icon("M12 3s5 4.5 5 10a5 5 0 01-10 0c0-2.5 1.5-4 1.5-4S9 11 11 11c0-3 1-8 1-8z"),
  compare: icon("M8 3v18M16 3v18M3 8h5M16 16h5"),
  tag: icon("M3 12V3h9l9 9-9 9z M7.5 7.5h.01"),
  grid: icon("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"),
  bolt: icon("M13 2L4 14h7l-1 8 9-12h-7z"),
};
