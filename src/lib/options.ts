import { allDevices, categoryInfo, fullName } from "./devices";
import { priceInfo } from "./price";
import type { PriceInfo } from "./currency";

/** Everything the device picker needs, serialisable for the client. */
export type DeviceOption = {
  slug: string;
  label: string;
  brand: string;
  category: string;
  categoryLabel: string;
  image?: string;
  price: PriceInfo;
};

export function deviceOptions(): DeviceOption[] {
  return allDevices().map((d) => ({
    slug: d.slug,
    label: fullName(d),
    brand: d.brand,
    category: d.category,
    categoryLabel: categoryInfo(d.category).label,
    image: d.image?.src,
    price: priceInfo(d),
  }));
}
