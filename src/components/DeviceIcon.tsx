import type { Category } from "@/data/types";

/**
 * Simple drawn device icon used until you add real product images.
 * (Use official press images from brand newsrooms, not photos copied from other sites.)
 */
export function DeviceIcon({ category, className = "" }: { category: Category; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      {category === "phones" && (
        <g {...common}>
          <rect x="19" y="6" width="26" height="52" rx="5" />
          <line x1="28" y1="11" x2="36" y2="11" />
          <circle cx="32" cy="52" r="1.5" />
        </g>
      )}
      {category === "laptops" && (
        <g {...common}>
          <rect x="12" y="14" width="40" height="27" rx="2.5" />
          <path d="M6 47h52l-3 4H9z" />
        </g>
      )}
      {category === "watches" && (
        <g {...common}>
          <path d="M24 14l2-8h12l2 8M24 50l2 8h12l2-8" />
          <rect x="18" y="14" width="28" height="36" rx="8" />
          <path d="M32 24v8l5 4" />
        </g>
      )}
    </svg>
  );
}
