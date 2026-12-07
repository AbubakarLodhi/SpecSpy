import Link from "next/link";
import type { Device } from "@/data/types";
import { categoryInfo, fullName } from "@/lib/devices";
import { formatDate } from "@/lib/site";
import { pkPrice } from "@/lib/price";
import { Badge, Cover, Kicker } from "./Cover";

export function StatusBadge({ status }: { status: Device["status"] }) {
  if (status === "released") return null;
  return <Badge tone={status === "upcoming" ? "amber" : "dark"}>{status}</Badge>;
}

/** Product card with a 3D tilt on hover. */
export function DeviceCard({ device, badge }: { device: Device; badge?: string }) {
  return (
    <Link
      href={`/specs/${device.slug}`}
      data-tilt="7"
      className="hover-img group relative block rounded-lg bg-surface shadow-sm overflow-hidden"
    >
      <div className="relative">
        <Cover brand={device.brand} category={device.category} image={device.image} className="aspect-[4/3]" iconClass="w-2/5 h-2/5" />
        <div className="absolute top-2.5 left-2.5 flex gap-1 pop-3d">
          {badge && <Badge tone={badge === "NEW" ? "green" : badge === "HOT" ? "red" : "blue"}>{badge}</Badge>}
          <StatusBadge status={device.status} />
        </div>
      </div>
      <div className="p-3.5 pop-3d">
        <Kicker>{device.brand}</Kicker>
        <h3 className="mt-0.5 font-semibold leading-snug group-hover:text-accent transition-colors">{device.name}</h3>
        <ul className="mt-1.5 text-xs text-muted space-y-0.5">
          <li>{device.highlights.display}</li>
          <li>{device.highlights.chip}</li>
          <li>{device.highlights.battery}</li>
        </ul>
        <PriceLine device={device} />
      </div>
      <span className="sr-only">{fullName(device)} full specs</span>
    </Link>
  );
}

/** PKR price first (official or approximate), US price underneath. */
export function PriceLine({ device, compact = false }: { device: Device; compact?: boolean }) {
  const pk = pkPrice(device);
  if (!pk && !device.priceUsd) {
    return <p className="mt-2 text-sm text-muted">{formatDate(device.releaseDate)}</p>;
  }
  return (
    <div className={compact ? "mt-0.5" : "mt-2"}>
      {pk && (
        <p className={`${compact ? "text-xs" : "text-sm"} font-bold text-accent`} title={pk.note}>
          {pk.text}
          {pk.official && !compact && <span className="ml-1.5 align-middle"><Badge tone="green">Official PK</Badge></span>}
        </p>
      )}
      {device.priceUsd && <p className={`${compact ? "text-[10px]" : "text-xs"} text-muted`}>US ${device.priceUsd}</p>}
    </div>
  );
}

/** Small product tile for the "popular phones" strip. */
export function DeviceTile({ device, badge }: { device: Device; badge?: string }) {
  return (
    <Link href={`/specs/${device.slug}`} data-tilt="12" className="hover-img group relative block rounded-lg p-2 text-center">
      <div className="relative mx-auto w-24 sm:w-28">
        <Cover brand={device.brand} category={device.category} image={device.image} className="aspect-square rounded-lg shadow-md" iconClass="w-1/2 h-1/2" showBrand={false} sizes="160px" />
        {badge && (
          <span className="absolute -top-2 -right-2 pop-3d">
            <Badge tone={badge === "NEW" ? "green" : badge === "HOT" ? "red" : "blue"}>{badge}</Badge>
          </span>
        )}
      </div>
      <p className="mt-2 text-xs font-semibold leading-tight group-hover:text-accent transition-colors">{fullName(device)}</p>
      {pkPrice(device) || device.priceUsd ? <PriceLine device={device} compact /> : <p className="text-xs text-muted">Price TBA</p>}
    </Link>
  );
}

/** Row with a small thumbnail, used in lists and sidebars. */
export function DeviceRow({ device, meta }: { device: Device; meta?: string }) {
  return (
    <Link href={`/specs/${device.slug}`} className="hover-img group flex gap-3 py-3 first:pt-0 last:pb-0">
      <Cover brand={device.brand} category={device.category} image={device.image} className="shrink-0 w-20 h-14 rounded-md" iconClass="w-1/2 h-1/2" showBrand={false} sizes="160px" />
      <div className="min-w-0">
        <Kicker>{categoryInfo(device.category).label}</Kicker>
        <p className="font-semibold text-sm leading-snug group-hover:text-accent transition-colors">{fullName(device)}</p>
        <p className="mt-0.5 text-xs text-muted">{meta ?? `${formatDate(device.releaseDate)}${pkPrice(device) ? ` · ${pkPrice(device)!.text}` : ""}`}</p>
      </div>
    </Link>
  );
}
