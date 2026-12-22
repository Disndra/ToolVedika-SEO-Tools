import type { SeoToolDefinition } from "../tools.types";

export const utilityTools: SeoToolDefinition[] = [
  {
    id: "google-search-operators-generator",
    name: "Google Search Operators Generator",
    slug: "google-search-operators-generator",
    category: "search-seo-utilities",
    icon: "SearchCode",
    description:
      "Build precise Google search queries using site:, inurl:, intitle:, filetype:, exact match, and exclusion operators.",
    metaTitle: "Google Search Operators Generator – Query Builder | ToolVedika",
    metaDescription:
      "Construct advanced Google search operator queries (site:, intitle:, inurl:, filetype:, OR, -) visually without memorizing syntax.",
    keywords: ["google search operators", "search query builder", "site operator"],
    processingMode: "generator",
    relatedSlugs: ["utm-link-builder", "html-seo-audit", "seo-checklist-generator"],
    howToUse: [
      "Fill in keywords, exact phrase, excluded words, site: domain, intitle:, inurl:, or filetype:.",
      "Copy the assembled query or click Open in Google Search.",
    ],
    examples: [
      {
        title: "Find Indexed PDFs on a Domain",
        summary: "Builds `site:example.com filetype:pdf` in one click.",
      },
    ],
    benefits: [
      "Prevents spacing mistakes like `site: example.com` (no space after colon).",
      "Includes common SEO audit presets (indexed subdomains, HTTP pages, guest posts).",
    ],
    faqs: [
      {
        question: "Why shouldn't there be a space after `site:`?",
        answer: "Google treats `site:example.com` as an operator, whereas `site: example.com` with a space may be treated as a regular word.",
      },
    ],
  },
  {
    id: "utm-link-builder",
    name: "UTM Link Builder",
    slug: "utm-link-builder",
    category: "search-seo-utilities",
    icon: "Tag",
    description:
      "Create properly encoded campaign URLs with utm_source, utm_medium, utm_campaign, utm_term, and utm_content parameters.",
    metaTitle: "UTM Link Builder – Campaign URL Generator | ToolVedika",
    metaDescription:
      "Build clean, URL-encoded UTM tracking links for Google Analytics campaigns with presets and fragment preservation.",
    keywords: ["utm link builder", "utm generator", "campaign url builder"],
    popular: true,
    processingMode: "generator",
    relatedSlugs: ["utm-parameter-parser", "url-parameter-cleaner", "url-structure-analyzer"],
    howToUse: [
      "Enter your destination URL and required utm_source, utm_medium, and utm_campaign values.",
      "Optionally add utm_term and utm_content, or choose lowercase/hyphen normalization.",
      "Copy the generated campaign URL.",
    ],
    examples: [
      {
        title: "Newsletter Link",
        summary: "Appends `?utm_source=newsletter&utm_medium=email&utm_campaign=spring_launch` while preserving existing query/hash.",
      },
    ],
    benefits: [
      "Preserves existing query parameters and URL #fragments.",
      "Optional lowercase enforcement avoids split analytics reporting.",
    ],
    faqs: [
      {
        question: "Are UTM parameters case-sensitive in Google Analytics?",
        answer: "Yes. `Email` and `email` appear as separate rows in GA4, so keeping UTM values lowercase is recommended.",
      },
    ],
  },
  {
    id: "utm-parameter-parser",
    name: "UTM Parameter Parser",
    slug: "utm-parameter-parser",
    category: "search-seo-utilities",
    icon: "ListFilter",
    description:
      "Extract and inspect utm_source, utm_medium, utm_campaign, utm_term, utm_content, and other query parameters from URLs.",
    metaTitle: "UTM Parameter Parser – Decode Campaign URLs | ToolVedika",
    metaDescription:
      "Parse and decode UTM tracking parameters and all query strings from single or bulk URLs in your browser.",
    keywords: ["utm parser", "decode utm url", "url query parser"],
    processingMode: "analyzer",
    relatedSlugs: ["utm-link-builder", "url-parameter-cleaner", "url-structure-analyzer"],
    howToUse: [
      "Paste one or more URLs containing UTM or query parameters.",
      "Inspect decoded UTM fields, other query parameters, and the base URL.",
    ],
    examples: [
      {
        title: "Verify Ad Landing URLs",
        summary: "Decodes encoded `%20` values and flags missing `utm_source` or uppercase inconsistencies.",
      },
    ],
    benefits: [
      "Separates UTM parameters from other functional query parameters.",
      "Supports bulk URL parsing and CSV export.",
    ],
    faqs: [
      {
        question: "Should internal links on my own website use UTM parameters?",
        answer: "No. Using UTM parameters on internal links overwrites the original acquisition source in analytics.",
      },
    ],
  },
  {
    id: "image-alt-text-checker",
    name: "Image Alt Text Checker",
    slug: "image-alt-text-checker",
    category: "search-seo-utilities",
    icon: "Image",
    description:
      "Inspect all <img> elements in pasted HTML for missing alt attributes, empty alt text, generic filenames, and overly long descriptions.",
    metaTitle: "Image Alt Text Checker – HTML Image Audit | ToolVedika",
    metaDescription:
      "Analyze <img> tags in HTML source code to find missing alt attributes, decorative empty alts, and filename-like alt text.",
    keywords: ["image alt text checker", "missing alt checker", "img alt audit"],
    processingMode: "analyzer",
    relatedSlugs: ["html-seo-audit", "anchor-text-analyzer", "meta-tag-analyzer"],
    howToUse: [
      "Paste HTML source code or upload an .html file.",
      "Review every <img> element categorized as Missing Alt, Empty Alt (decorative), or Descriptive Alt.",
    ],
    examples: [
      {
        title: "Accessibility & Image SEO Audit",
        summary: "Flags 3 images missing `alt` and 1 image using `IMG_202501.jpg` as alt text.",
      },
    ],
    benefits: [
      "Distinguishes missing `alt` (error) from intentional decorative `alt=\"\"`.",
      "Detects generic placeholders like `image1.png` or `photo`.",
    ],
    faqs: [
      {
        question: "When is an empty `alt=\"\"` attribute appropriate?",
        answer: "For purely decorative images (like background flourishes or spacer icons), `alt=\"\"` tells screen readers to skip the image.",
      },
    ],
  },
  {
    id: "anchor-text-analyzer",
    name: "Anchor Text Analyzer",
    slug: "anchor-text-analyzer",
    category: "search-seo-utilities",
    icon: "Anchor",
    description:
      "Analyze anchor text distribution across all <a> links in HTML, flagging generic phrases, empty anchors, and repetitive exact anchors.",
    metaTitle: "Anchor Text Analyzer – HTML Link Text Audit | ToolVedika",
    metaDescription:
      "Inspect anchor text frequency, generic anchor warnings ('click here', 'read more'), and internal vs. external anchor distribution.",
    keywords: ["anchor text analyzer", "link text checker", "html anchor audit"],
    processingMode: "analyzer",
    relatedSlugs: ["internal-link-analyzer", "external-link-extractor", "html-link-extractor"],
    howToUse: [
      "Paste HTML source code or upload an .html file (with optional base URL).",
      "Inspect anchor text frequency, word count, and generic/empty anchor warnings.",
    ],
    examples: [
      {
        title: "Improve Link Accessibility & Context",
        summary: "Highlights 4 links labeled 'Learn more' so you can replace them with descriptive anchor text.",
      },
    ],
    benefits: [
      "Groups identical anchor texts and shows target URLs.",
      "Flags empty anchors and non-descriptive generic link labels.",
    ],
    faqs: [
      {
        question: "Why avoid generic anchor text like 'click here'?",
        answer: "Descriptive anchor text helps both screen-reader users and search engines understand what the linked page is about.",
      },
    ],
  },
  {
    id: "html-seo-audit",
    name: "HTML SEO Audit Tool",
    slug: "html-seo-audit",
    category: "search-seo-utilities",
    icon: "ClipboardCheck",
    description:
      "Run a comprehensive client-side technical & on-page HTML SEO audit with Passed, Warnings, Issues, Recommendations, and a transparent heuristic score.",
    metaTitle: "HTML SEO Audit Tool – On-Page & Technical Checker | ToolVedika",
    metaDescription:
      "Audit HTML source code for title, meta description, canonical, robots, headings, images, links, Open Graph, JSON-LD, viewport, and duplicate IDs.",
    keywords: ["html seo audit", "on-page seo checker", "technical seo audit"],
    popular: true,
    processingMode: "audit",
    relatedSlugs: ["meta-tag-analyzer", "heading-structure-checker", "image-alt-text-checker"],
    howToUse: [
      "Paste full HTML source code, upload an .html file, or fetch a CORS-enabled URL.",
      "Click Run HTML SEO Audit.",
      "Review Passed Checks, Warnings, Issues, Recommendations, and the transparent ToolVedika heuristic breakdown.",
    ],
    examples: [
      {
        title: "Pre-Launch Page Audit",
        summary: "Checks 16 on-page and technical signals locally and lists exact fixes before deployment.",
      },
    ],
    benefits: [
      "Checks 16 documented local criteria (title, description, canonical, robots, H1, hierarchy, alt, links, OG, Twitter, JSON-LD, lang, viewport, duplicate IDs, accessibility).",
      "Displays exact weights and clearly states the score is a ToolVedika heuristic score, not a Google ranking score.",
    ],
    faqs: [
      {
        question: "Is the ToolVedika heuristic score a Google ranking metric?",
        answer: "No. It is a transparent weighted summary of the 16 local HTML checks performed in your browser, not a Google search ranking score.",
      },
    ],
  },
  {
    id: "seo-checklist-generator",
    name: "SEO Checklist Generator",
    slug: "seo-checklist-generator",
    category: "search-seo-utilities",
    icon: "CheckSquare",
    description:
      "Generate an interactive, exportable SEO launch and audit checklist tailored to your site type (Blog, SaaS, Ecommerce, Local, Static).",
    metaTitle: "SEO Checklist Generator – Interactive Audit List | ToolVedika",
    metaDescription:
      "Create a customized, interactive SEO checklist for site launches, blogs, ecommerce, or technical audits and export as Markdown or CSV.",
    keywords: ["seo checklist generator", "technical seo checklist", "launch seo checklist"],
    processingMode: "utility",
    relatedSlugs: ["html-seo-audit", "robots-txt-generator", "xml-sitemap-generator"],
    howToUse: [
      "Select your website type and focus areas (Technical, On-Page, Content, Schema, Performance).",
      "Check off completed items (saved locally in your browser) or add custom items.",
      "Export your checklist as Markdown or CSV.",
    ],
    examples: [
      {
        title: "New Static Site Launch",
        summary: "Generates a 25-point checklist covering canonicals, sitemap.xml, robots.txt, OG tags, and 404 handling.",
      },
    ],
    benefits: [
      "Persists progress locally in localStorage.",
      "Exports clean Markdown task lists (`- [ ] ...`) for GitHub or Notion.",
    ],
    faqs: [
      {
        question: "Is my checklist progress saved?",
        answer: "Yes, checked items are stored locally in your browser's localStorage and never sent to a server.",
      },
    ],
  },
  {
    id: "html-link-extractor",
    name: "HTML Link Extractor",
    slug: "html-link-extractor",
    category: "search-seo-utilities",
    icon: "Link2",
    description:
      "Extract all hyperlinks (<a href>) from pasted HTML with filtering by internal/external, rel attributes, and TXT/CSV export.",
    metaTitle: "HTML Link Extractor – Extract URLs from HTML | ToolVedika",
    metaDescription:
      "Extract all links and anchor texts from HTML source code, filter by internal/external or rel attribute, and export as TXT or CSV.",
    keywords: ["html link extractor", "extract urls from html", "link scraper"],
    processingMode: "analyzer",
    relatedSlugs: ["internal-link-analyzer", "external-link-extractor", "anchor-text-analyzer"],
    howToUse: [
      "Paste HTML source code or upload an .html file (with optional base URL).",
      "Filter extracted links by All, Internal, External, or Nofollow.",
      "Copy URLs or download as CSV/TXT.",
    ],
    examples: [
      {
        title: "Export Page Links to CSV",
        summary: "Extracts href, resolved URL, anchor text, rel, and target for every <a> element.",
      },
    ],
    benefits: [
      "Deduplicates or preserves all link occurrences on demand.",
      "Exports structured CSV with href, anchor text, and rel attributes.",
    ],
    faqs: [
      {
        question: "Does this extract mailto: and tel: links?",
        answer: "Yes, you can inspect all href values or filter specifically to http/https web links.",
      },
    ],
  },
];
