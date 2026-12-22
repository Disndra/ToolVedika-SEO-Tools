import type { SeoCategoryId } from "./categories.config";
import type { SeoToolDefinition } from "./tools.types";
import { metaTools } from "./registry/meta-tools";
import { keywordTools } from "./registry/keyword-tools";
import { technicalTools } from "./registry/technical-tools";
import { schemaTools } from "./registry/schema-tools";
import { utilityTools } from "./registry/utility-tools";

export type { SeoToolDefinition, ToolExample, ToolFaq, ToolProcessingMode } from "./tools.types";

export const seoToolsRegistry: SeoToolDefinition[] = [
  ...metaTools,
  ...keywordTools,
  ...technicalTools,
  ...schemaTools,
  ...utilityTools,
];

export function getToolBySlug(slug: string): SeoToolDefinition | undefined {
  return seoToolsRegistry.find((t) => t.slug === slug);
}

export function getToolsByCategory(category: SeoCategoryId): SeoToolDefinition[] {
  return seoToolsRegistry.filter((t) => t.category === category);
}

export function getPopularTools(): SeoToolDefinition[] {
  return seoToolsRegistry.filter((t) => t.popular);
}

export function getRelatedTools(tool: SeoToolDefinition): SeoToolDefinition[] {
  return tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((item): item is SeoToolDefinition => Boolean(item));
}
