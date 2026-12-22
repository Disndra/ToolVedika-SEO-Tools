import type { SeoCategoryId } from "./categories.config";

export type ToolProcessingMode =
  | "generator"
  | "analyzer"
  | "validator"
  | "utility"
  | "audit";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolExample {
  title: string;
  summary: string;
}

export interface SeoToolDefinition {
  id: string;
  name: string;
  slug: string;
  category: SeoCategoryId;
  icon: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  popular?: boolean;
  processingMode: ToolProcessingMode;
  relatedSlugs: string[];
  howToUse: string[];
  examples: ToolExample[];
  benefits: string[];
  faqs: ToolFaq[];
}
