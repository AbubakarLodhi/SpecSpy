import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

export function StaticPage({
  title,
  path,
  description,
  children,
}: {
  title: string;
  path: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 space-y-6">
      <PageHeader crumbs={[{ name: title, href: path }]} title={title} description={description} />
      <article className="prose-article rounded-lg bg-surface p-5 shadow-sm sm:p-8">{children}</article>
    </div>
  );
}
