import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("laptops");

export default function Page() {
  return <CategoryPage id="laptops" />;
}
