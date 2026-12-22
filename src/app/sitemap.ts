import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site.config";
import { categoriesConfig } from "@/config/categories.config";
import { seoToolsRegistry } from "@/config/tools.config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const lastModified = new Date("2026-12-22");

  const staticRoutes = [
    "/",
    "/tools/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
    "/disclaimer/",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
  }));

  const categoryRoutes = categoriesConfig.map((cat) => ({
    url: `${baseUrl}/categories/${cat.slug}/`,
    lastModified,
  }));

  const toolRoutes = seoToolsRegistry.map((tool) => ({
    url: `${baseUrl}/${tool.slug}/`,
    lastModified,
  }));

  return [...staticRoutes, ...categoryRoutes, ...toolRoutes];
}
