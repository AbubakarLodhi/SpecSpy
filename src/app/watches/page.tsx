import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("watches");

export default function Page() {
  return <CategoryPage id="watches" />;
}
