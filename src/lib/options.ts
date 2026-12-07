import { allDevices, categoryInfo, fullName } from "./devices";
import { pkPrice } from "./price";

/** Everything the device picker needs, serialisable for the client. */
export type DeviceOption = {
  slug: string;
  label: string;
  brand: string;
  category: string;
  categoryLabel: string;
  image?: string;
  price?: string;
};

export function deviceOptions(): DeviceOption[] {
  return allDevices().map((d) => ({
    slug: d.slug,
    label: fullName(d),
    brand: d.brand,
    category: d.category,
    categoryLabel: categoryInfo(d.category).label,
    image: d.image?.src,
    price: pkPrice(d)?.text ?? (d.priceUsd ? `$${d.priceUsd}` : undefined),
  }));
}
