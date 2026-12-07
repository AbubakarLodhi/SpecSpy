import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("phones");

export default function Page() {
  return <CategoryPage id="phones" />;
}
