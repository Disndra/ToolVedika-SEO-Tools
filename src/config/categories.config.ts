export type SeoCategoryId =
  | "meta-tags-serp"
  | "keyword-content-seo"
  | "technical-seo"
  | "schema-structured-data"
  | "search-seo-utilities";

export interface SeoCategoryConfig {
  id: SeoCategoryId;
  slug: SeoCategoryId;
  name: string;
  navLabel: string;
  shortDescription: string;
  description: string;
  icon: string;
}

export const categoriesConfig: SeoCategoryConfig[] = [
  {
    id: "meta-tags-serp",
    slug: "meta-tags-serp",
    name: "Meta Tags & SERP",
    navLabel: "Meta & Content",
    shortDescription:
      "Generate and inspect title tags, meta descriptions, Open Graph, Twitter Cards, and SERP snippets.",
    description:
      "Create valid HTML meta tags, preview desktop and mobile Google search snippets, check character and pixel-width limits, and configure Open Graph, Twitter Card, canonical, and robots directives.",
    icon: "Tags",
  },
  {
    id: "keyword-content-seo",
    slug: "keyword-content-seo",
    name: "Keyword & Content SEO",
    navLabel: "Keywords",
    shortDescription:
      "Analyze keyword density, n-grams, readability, headings, and organize keyword lists locally.",
    description:
      "Inspect keyword frequency, phrase density, content readability, and heading hierarchy, or clean, merge, group, and combine keyword lists using deterministic client-side processing.",
    icon: "KeyRound",
  },
  {
    id: "technical-seo",
    slug: "technical-seo",
    name: "Technical SEO",
    navLabel: "Technical SEO",
    shortDescription:
      "Build and validate robots.txt, XML/HTML sitemaps, hreflang tags, redirects, and URL structures.",
    description:
      "Configure crawl directives, generate and validate XML sitemaps, test robots.txt rules, build Apache .htaccess and Nginx redirects, clean tracking parameters, and inspect links.",
    icon: "Wrench",
  },
  {
    id: "schema-structured-data",
    slug: "schema-structured-data",
    name: "Schema & Structured Data",
    navLabel: "Structured Data",
    shortDescription:
      "Generate and validate Schema.org JSON-LD markup for articles, FAQs, products, events, and more.",
    description:
      "Build syntactically valid JSON-LD structured data for 11 common Schema.org types with required/recommended field indicators and validate custom JSON-LD snippets.",
    icon: "Braces",
  },
  {
    id: "search-seo-utilities",
    slug: "search-seo-utilities",
    name: "Search & SEO Utilities",
    navLabel: "Search Tools",
    shortDescription:
      "Audit HTML source code, build UTM links, compose search operators, and check alt/anchor text.",
    description:
      "Run comprehensive client-side HTML SEO audits, build and parse UTM campaign URLs, construct advanced Google search operator queries, and inspect image alt and anchor text.",
    icon: "Compass",
  },
];

export function getCategoryById(id: SeoCategoryId): SeoCategoryConfig {
  const found = categoriesConfig.find((c) => c.id === id);
  if (!found) {
    throw new Error(`Unknown SEO category: ${id}`);
  }
  return found;
}
