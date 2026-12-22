import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categoriesConfig, type SeoCategoryId } from "@/config/categories.config";
import { getToolsByCategory } from "@/config/tools.config";
import { siteConfig } from "@/config/site.config";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolCard } from "@/components/tools/ToolCard";
import { ToolIcon } from "@/components/ui/IconMap";
import { JsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return categoriesConfig.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = categoriesConfig.find((c) => c.slug === slug);
  if (!category) return {};

  return {
    title: `${category.name} – Free Online SEO Tools`,
    description: category.description,
    alternates: {
      canonical: `/categories/${category.slug}/`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categoriesConfig.find((c) => c.slug === slug);
  if (!category) notFound();

  const tools = getToolsByCategory(category.id as SeoCategoryId);
  const baseUrl = siteConfig.url.replace(/\/+$/, "");

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: category.name,
        item: `${baseUrl}/categories/${category.slug}/`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <JsonLd data={breadcrumbLd} />
      <Breadcrumbs items={[{ label: category.name }]} />

      <div className="mb-10 flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
          <ToolIcon name={category.icon} className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {category.name} ({tools.length})
          </h1>
          <p className="mt-2 max-w-3xl text-base text-slate-600 dark:text-slate-300">
            {category.description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  );
}
