import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { seoToolsRegistry, getToolBySlug } from "@/config/tools.config";
import { getCategoryById } from "@/config/categories.config";
import { siteConfig } from "@/config/site.config";
import { JsonLd } from "@/components/seo/JsonLd";
import { ToolPageShell } from "@/components/tools/ToolPageShell";
import { ToolRenderer } from "@/components/tools/ToolRenderer";

export function generateStaticParams() {
  return seoToolsRegistry.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  const url = `${siteConfig.url.replace(/\/+$/, "")}/${tool.slug}/`;
  return {
    title: tool.metaTitle,
    description: tool.metaDescription,
    alternates: {
      canonical: `/${tool.slug}/`,
    },
    openGraph: {
      type: "website",
      url,
      title: tool.metaTitle,
      description: tool.metaDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: tool.metaTitle,
      description: tool.metaDescription,
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const category = getCategoryById(tool.category);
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
      {
        "@type": "ListItem",
        position: 3,
        name: tool.name,
        item: `${baseUrl}/${tool.slug}/`,
      },
    ],
  };

  const webAppLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: `${baseUrl}/${tool.slug}/`,
    description: tool.description,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <>
      <JsonLd data={[breadcrumbLd, webAppLd]} />
      <ToolPageShell tool={tool}>
        <ToolRenderer slug={tool.slug} category={tool.category} />
      </ToolPageShell>
    </>
  );
}
