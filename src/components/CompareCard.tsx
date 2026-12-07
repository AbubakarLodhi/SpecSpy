import Link from "next/link";
import type { Device } from "@/data/types";
import { fullName } from "@/lib/devices";
import { Cover } from "./Cover";

/** Two covers face to face with a "VS" badge; tilts in 3D on hover. */
export function CompareCard({ a, b, slug }: { a: Device; b: Device; slug: string }) {
  return (
    <Link href={`/compare/${slug}`} data-tilt="8" className="hover-img group relative block rounded-lg bg-surface border border-border overflow-hidden">
      <div className="relative grid grid-cols-2">
        <Cover brand={a.brand} category={a.category} image={a.image} className="aspect-[4/3]" iconClass="w-1/2 h-1/2" />
        <Cover brand={b.brand} category={b.category} image={b.image} className="aspect-[4/3]" iconClass="w-1/2 h-1/2" />
        <span className="pop-3d absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-accent text-white text-xs font-extrabold ring-4 ring-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
          VS
        </span>
      </div>
      <p className="p-3 text-sm font-semibold leading-snug pop-3d group-hover:text-accent transition-colors">
        {fullName(a)} <span className="text-muted font-normal">vs</span> {fullName(b)}
      </p>
    </Link>
  );
}
