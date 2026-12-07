import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/**
 * Standard header for inner pages: breadcrumbs, then a white panel with the
 * red-bar title, a short description and optional extras (stats, tools…).
 */
export function PageHeader({
  crumbs,
  title,
  description,
  kicker,
  children,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  description?: ReactNode;
  kicker?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <>
      <Breadcrumbs items={crumbs} />
      <header
        className="enter relative z-10 rounded-lg bg-surface shadow-sm p-5 sm:p-7"
        style={{ backgroundImage: "radial-gradient(circle at 100% 0%, rgba(227,30,36,0.08), transparent 45%)" }}
      >
        {kicker && <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-accent">{kicker}</p>}
        <h1 className="flex items-start gap-3 text-2xl sm:text-4xl font-extrabold leading-tight">
          <span className="mt-1.5 sm:mt-2 inline-block w-1 h-6 sm:h-8 shrink-0 rounded bg-accent" />
          <span>{title}</span>
        </h1>
        {description && <p className="mt-3 max-w-3xl text-muted sm:text-[15px]">{description}</p>}
        {children && <div className="mt-5">{children}</div>}
      </header>
    </>
  );
}

/** Small stat chips under a page title. */
export function Stats({ items }: { items: [label: string, value: string | number][] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map(([label, value]) => (
        <span key={label} className="inline-flex items-baseline gap-1.5 rounded-full bg-chip px-3 py-1 text-xs">
          <b className="font-heading text-sm text-heading">{value}</b>
          <span className="text-muted">{label}</span>
        </span>
      ))}
    </div>
  );
}
