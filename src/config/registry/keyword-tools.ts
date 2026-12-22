import type { SeoToolDefinition } from "../tools.types";

export const keywordTools: SeoToolDefinition[] = [
  {
    id: "keyword-density-checker",
    name: "Keyword Density Checker",
    slug: "keyword-density-checker",
    category: "keyword-content-seo",
    icon: "Percent",
    description:
      "Analyze total words, unique words, single-word, 2-word, and 3-word phrase frequencies and density percentages locally.",
    metaTitle: "Keyword Density Checker – Word & N-Gram Frequency | ToolVedika",
    metaDescription:
      "Check keyword density, total words, unique words, and 1-word, 2-word, and 3-word phrases in your content with optional stop-word filtering.",
    keywords: ["keyword density checker", "n-gram analyzer", "keyword percentage"],
    popular: true,
    processingMode: "analyzer",
    relatedSlugs: ["keyword-frequency-analyzer", "keyword-position-checker", "seo-content-analyzer"],
    howToUse: [
      "Paste your article, webpage copy, or HTML text into the editor.",
      "Toggle stop-word filtering and optionally enter a specific target phrase to inspect.",
      "Review 1-word, 2-word, and 3-word frequency tables sorted by occurrences and density %.",
    ],
    examples: [
      {
        title: "Blog Draft Review",
        summary: "Spot over-repeated phrases in a 1,000-word draft without relying on arbitrary density targets.",
      },
    ],
    benefits: [
      "Calculates exact occurrences and percentage share for 1-, 2-, and 3-word n-grams.",
      "Optional English stop-word filter surfaces meaningful topic terms.",
      "Does not push a fake universal 'ideal density'—helps you write naturally.",
    ],
    faqs: [
      {
        question: "Is there an ideal keyword density percentage for SEO?",
        answer: "No. Modern search engines do not rank pages by a fixed keyword density percentage. Use density metrics only to spot accidental repetition or missing topic coverage.",
      },
    ],
  },
  {
    id: "keyword-frequency-analyzer",
    name: "Keyword Frequency Analyzer",
    slug: "keyword-frequency-analyzer",
    category: "keyword-content-seo",
    icon: "BarChart3",
    description:
      "Count exact occurrences of custom target keywords or top terms across your text with case-sensitivity and whole-word options.",
    metaTitle: "Keyword Frequency Analyzer – Count Term Occurrences | ToolVedika",
    metaDescription:
      "Count how many times specific keywords or top terms appear in your content with whole-word and case-sensitive controls.",
    keywords: ["keyword frequency", "word counter", "term occurrence counter"],
    processingMode: "analyzer",
    relatedSlugs: ["keyword-density-checker", "keyword-position-checker", "content-length-analyzer"],
    howToUse: [
      "Paste your content in the main text area.",
      "Enter comma- or line-separated target keywords to track.",
      "View occurrence counts, share of total words, and top recurring terms.",
    ],
    examples: [
      {
        title: "Check Topic Coverage",
        summary: "Verify that key product features or subtopics appear naturally in your landing page copy.",
      },
    ],
    benefits: [
      "Tracks both user-specified target terms and overall top terms.",
      "Supports whole-word matching and case-insensitive normalization.",
    ],
    faqs: [
      {
        question: "How is frequency different from density?",
        answer: "Frequency is the raw count of times a term appears, while density expresses that count as a percentage of total words.",
      },
    ],
  },
  {
    id: "keyword-position-checker",
    name: "Keyword Position in Content Checker",
    slug: "keyword-position-checker",
    category: "keyword-content-seo",
    icon: "MapPin",
    description:
      "Locate where target keywords appear inside your supplied text or HTML (first occurrence, paragraph index, and character offset).",
    metaTitle: "Keyword Position in Content Checker – On-Page Placement | ToolVedika",
    metaDescription:
      "Check where target keywords appear within your supplied content—first occurrence percentage, paragraph numbers, and heading presence.",
    keywords: ["keyword position in content", "on-page keyword placement", "keyword finder"],
    processingMode: "analyzer",
    relatedSlugs: ["keyword-density-checker", "heading-structure-checker", "seo-content-analyzer"],
    howToUse: [
      "Paste your article or HTML content.",
      "Enter one or more keywords to locate.",
      "Review first-occurrence word offset, percentage through the document, and matching paragraph numbers.",
    ],
    examples: [
      {
        title: "Intro Placement Check",
        summary: "Confirms whether your main topic appears in the opening paragraph and headings of your draft.",
      },
    ],
    benefits: [
      "Measures placement strictly within your supplied content—not live Google SERP rankings.",
      "Highlights early vs. late placement across paragraphs.",
    ],
    faqs: [
      {
        question: "Does this check my website's Google search ranking position?",
        answer: "No. This tool checks where a keyword appears inside your supplied text or HTML document. Live Google rank tracking requires external search APIs.",
      },
    ],
  },
  {
    id: "long-tail-keyword-generator",
    name: "Long-Tail Keyword Combination Generator",
    slug: "long-tail-keyword-generator",
    category: "keyword-content-seo",
    icon: "GitBranchPlus",
    description:
      "Generate structured long-tail keyword combinations locally using seed topics, intent modifiers, locations, and question prefixes.",
    metaTitle: "Long-Tail Keyword Combination Generator | ToolVedika",
    metaDescription:
      "Combine seed keywords with intent modifiers, question prefixes, and locations locally to brainstorm long-tail keyword ideas.",
    keywords: ["long tail keyword generator", "keyword combinations", "keyword brainstorm"],
    processingMode: "generator",
    relatedSlugs: ["keyword-permutation-generator", "keyword-merge-tool", "keyword-list-cleaner"],
    howToUse: [
      "Enter seed keywords (one per line).",
      "Select or customize intent modifiers (best, free, how to, near me, vs, etc.) and optional locations.",
      "Generate deduplicated combinations and export as plain text or CSV.",
    ],
    examples: [
      {
        title: "Local Service Combinations",
        summary: "Combines 'plumber', 'emergency', and city names into actionable service page keyword lists.",
      },
    ],
    benefits: [
      "100% deterministic local text processing—fast even for hundreds of combinations.",
      "Transparently avoids fabricated search volume, CPC, or difficulty numbers.",
    ],
    faqs: [
      {
        question: "Do generated keywords include search volume or CPC?",
        answer: "No. This tool generates structured text combinations locally without claiming verified search volume, CPC, or ranking difficulty.",
      },
    ],
  },
  {
    id: "keyword-permutation-generator",
    name: "Keyword Permutation Generator",
    slug: "keyword-permutation-generator",
    category: "keyword-content-seo",
    icon: "Shuffle",
    description:
      "Create Cartesian-product keyword permutations across up to three word lists with broad, phrase, or exact match formatting.",
    metaTitle: "Keyword Permutation Generator – List Combiner | ToolVedika",
    metaDescription:
      "Generate all permutations from 2 or 3 keyword columns with optional match-type wrappers (broad, phrase, exact) for SEO and PPC.",
    keywords: ["keyword permutation", "keyword multiplier", "ppc keyword combiner"],
    processingMode: "generator",
    relatedSlugs: ["long-tail-keyword-generator", "keyword-merge-tool", "keyword-list-cleaner"],
    howToUse: [
      "Enter terms into List A, List B, and optional List C (one per line).",
      "Choose separator (space, hyphen, etc.) and match format (plain, \"phrase\", [exact]).",
      "Copy or download the resulting permutations.",
    ],
    examples: [
      {
        title: "Product + Attribute + City",
        summary: "Combines 5 products × 4 attributes × 3 cities into 60 clean keyword phrases.",
      },
    ],
    benefits: [
      "Safely caps excessive Cartesian outputs in the browser to prevent tab freezes.",
      "Supports broad, phrase, and exact-match formatting.",
    ],
    faqs: [
      {
        question: "Can I combine 2 lists instead of 3?",
        answer: "Yes. Leave List C empty and the generator will combine List A × List B.",
      },
    ],
  },
  {
    id: "keyword-list-cleaner",
    name: "Keyword List Cleaner",
    slug: "keyword-list-cleaner",
    category: "keyword-content-seo",
    icon: "Sparkles",
    description:
      "Deduplicate, lowercase, trim whitespace, strip special symbols, sort alphabetically, and remove short or stop words from keyword lists.",
    metaTitle: "Keyword List Cleaner – Deduplicate & Normalize | ToolVedika",
    metaDescription:
      "Clean messy keyword exports: remove duplicates, trim spaces, normalize case, strip punctuation, and sort lists in your browser.",
    keywords: ["keyword cleaner", "deduplicate keywords", "clean keyword list"],
    processingMode: "utility",
    relatedSlugs: ["keyword-merge-tool", "keyword-grouping-tool", "keyword-permutation-generator"],
    howToUse: [
      "Paste your raw keyword list (newline or comma-separated).",
      "Choose cleaning options: deduplicate, lowercase, remove punctuation, sort A–Z or by length.",
      "Copy or download the cleaned list.",
    ],
    examples: [
      {
        title: "Clean CSV Keyword Export",
        summary: "Removes 120 duplicate rows and extra whitespace from a multi-source keyword dump.",
      },
    ],
    benefits: [
      "Shows before/after line counts and number of duplicates removed.",
      "Supports sorting alphabetically or by word/character length.",
    ],
    faqs: [
      {
        question: "Does deduplication ignore case?",
        answer: "Yes, when lowercase normalization is enabled, 'SEO Tools' and 'seo tools' are treated as duplicates.",
      },
    ],
  },
  {
    id: "keyword-grouping-tool",
    name: "Keyword Grouping Tool",
    slug: "keyword-grouping-tool",
    category: "keyword-content-seo",
    icon: "FolderTree",
    description:
      "Cluster keyword lists into topical groups locally based on shared root stems, common tokens, or custom bucket rules.",
    metaTitle: "Keyword Grouping Tool – Local Keyword Clustering | ToolVedika",
    metaDescription:
      "Group large keyword lists into topical clusters locally using shared token matching or custom seed rules.",
    keywords: ["keyword grouping", "keyword clustering", "group keywords"],
    processingMode: "utility",
    relatedSlugs: ["keyword-list-cleaner", "keyword-merge-tool", "long-tail-keyword-generator"],
    howToUse: [
      "Paste your keyword list (one keyword per line).",
      "Choose automatic token-based grouping or supply custom group names.",
      "Review clustered groups and export them as text or CSV.",
    ],
    examples: [
      {
        title: "Content Silo Planning",
        summary: "Groups 80 blog keywords into 'schema', 'sitemap', 'robots', and 'meta' topic clusters.",
      },
    ],
    benefits: [
      "Uses deterministic token-overlap clustering—no external API keys required.",
      "Exports clean Group → Keyword mappings.",
    ],
    faqs: [
      {
        question: "How does local keyword grouping work?",
        answer: "It normalizes words, ignores common stop words, and groups keywords that share the strongest common root terms or match your custom bucket labels.",
      },
    ],
  },
  {
    id: "keyword-merge-tool",
    name: "Keyword Merge Tool",
    slug: "keyword-merge-tool",
    category: "keyword-content-seo",
    icon: "Combine",
    description:
      "Merge two or more keyword lists using union, intersection, or difference (A minus B) with automatic deduplication.",
    metaTitle: "Keyword Merge Tool – Union, Intersect & Diff | ToolVedika",
    metaDescription:
      "Combine, intersect, or subtract two keyword lists in your browser with case-insensitive deduplication and sorting.",
    keywords: ["keyword merge", "compare keyword lists", "keyword intersection"],
    processingMode: "utility",
    relatedSlugs: ["keyword-list-cleaner", "keyword-grouping-tool", "keyword-permutation-generator"],
    howToUse: [
      "Paste List A and List B into their respective panels.",
      "Choose operation: Union (all unique), Intersection (in both), or Difference (only in A / only in B).",
      "Copy or download the merged output.",
    ],
    examples: [
      {
        title: "Find Missing Content Topics",
        summary: "Use 'Only in List B' to spot competitor topics not yet in your content plan.",
      },
    ],
    benefits: [
      "Displays counts for List A, List B, and the resulting set.",
      "Handles thousands of lines instantaneously in the browser.",
    ],
    faqs: [
      {
        question: "Can I merge comma-separated lists?",
        answer: "Yes, both newline- and comma-separated inputs are parsed cleanly.",
      },
    ],
  },
  {
    id: "seo-content-analyzer",
    name: "SEO Content Analyzer",
    slug: "seo-content-analyzer",
    category: "keyword-content-seo",
    icon: "FileSearch",
    description:
      "Evaluate word count, sentence structure, heading usage, readability, and target keyword presence in your article or HTML.",
    metaTitle: "SEO Content Analyzer – Readability, Headings & Terms | ToolVedika",
    metaDescription:
      "Analyze article drafts or HTML for word count, reading time, readability grade, heading structure, and target keyword placement.",
    keywords: ["seo content analyzer", "content audit", "article seo checker"],
    popular: true,
    processingMode: "analyzer",
    relatedSlugs: ["readability-score-checker", "heading-structure-checker", "keyword-density-checker"],
    howToUse: [
      "Paste plain text, Markdown, or HTML content into the analyzer.",
      "Optionally specify a focus keyword to check its presence in headings and body.",
      "Review metrics, readability score, and actionable content observations.",
    ],
    examples: [
      {
        title: "Pre-Publish Editorial Check",
        summary: "Verifies reading time, paragraph length, H1/H2 usage, and keyword occurrence.",
      },
    ],
    benefits: [
      "Combines length, readability, heading, and keyword checks in one dashboard.",
      "Clearly distinguishes factual metrics from heuristic suggestions.",
    ],
    faqs: [
      {
        question: "Does a higher content score guarantee higher Google rankings?",
        answer: "No. Content metrics help ensure clarity and structure, but search rankings depend on relevance, authority, intent match, and many other factors.",
      },
    ],
  },
  {
    id: "heading-structure-checker",
    name: "Heading Structure Checker",
    slug: "heading-structure-checker",
    category: "keyword-content-seo",
    icon: "ListTree",
    description:
      "Inspect H1–H6 heading hierarchy from HTML or Markdown to catch missing H1s, multiple H1s, and skipped heading levels.",
    metaTitle: "Heading Structure Checker – H1 to H6 Hierarchy | ToolVedika",
    metaDescription:
      "Visualize H1–H6 heading outlines from HTML source code or Markdown and detect skipped levels or empty headings.",
    keywords: ["heading structure checker", "h1 checker", "h1 h6 outline", "heading hierarchy"],
    processingMode: "analyzer",
    relatedSlugs: ["html-seo-audit", "seo-content-analyzer", "content-length-analyzer"],
    howToUse: [
      "Paste HTML source code (or Markdown with # headings) or upload an .html file.",
      "Click Analyze Headings to build a visual indented H1–H6 outline.",
      "Fix any flagged issues such as skipped levels (e.g., H2 jumping to H4) or empty headings.",
    ],
    examples: [
      {
        title: "Accessibility & SEO Outline",
        summary: "Displays a tree of 1 H1, 4 H2s, and 7 H3s, highlighting one skipped H2→H4 jump.",
      },
    ],
    benefits: [
      "Supports both HTML tags and Markdown headings.",
      "Improves both semantic SEO and screen-reader navigation.",
    ],
    faqs: [
      {
        question: "Is having more than one H1 tag penalized by Google?",
        answer: "Google can handle multiple H1 tags in HTML5, but using a single descriptive H1 followed by sequential H2–H6 headings is best for clarity and accessibility.",
      },
    ],
  },
  {
    id: "readability-score-checker",
    name: "Readability Score Checker",
    slug: "readability-score-checker",
    category: "keyword-content-seo",
    icon: "BookOpenCheck",
    description:
      "Calculate Flesch Reading Ease, Flesch-Kincaid Grade Level, average sentence length, and syllable metrics in your browser.",
    metaTitle: "Readability Score Checker – Flesch Reading Ease | ToolVedika",
    metaDescription:
      "Measure Flesch Reading Ease, Flesch-Kincaid Grade Level, sentence length, and complex word counts for clearer web copy.",
    keywords: ["readability checker", "flesch reading ease", "flesch kincaid grade"],
    processingMode: "analyzer",
    relatedSlugs: ["content-length-analyzer", "seo-content-analyzer", "keyword-density-checker"],
    howToUse: [
      "Paste your text or HTML copy into the input box.",
      "View Flesch Reading Ease (0–100), Flesch-Kincaid Grade Level, and sentence/word averages.",
      "Use the feedback to simplify overly dense sentences where appropriate.",
    ],
    examples: [
      {
        title: "Documentation Clarity Check",
        summary: "Identifies sentences averaging 28+ words that could be split for easier scanning.",
      },
    ],
    benefits: [
      "Uses standard Flesch formulas with transparent sentence, word, and syllable counts.",
      "Strips HTML tags automatically if you paste webpage markup.",
    ],
    faqs: [
      {
        question: "What Flesch Reading Ease score should I aim for?",
        answer: "For general web audiences, 60–70 (roughly 7th–9th grade level) is widely considered easy to read, though technical documentation may naturally score lower.",
      },
    ],
  },
  {
    id: "content-length-analyzer",
    name: "Content Length Analyzer",
    slug: "content-length-analyzer",
    category: "keyword-content-seo",
    icon: "FileText",
    description:
      "Measure words, characters (with and without spaces), sentences, paragraphs, and estimated reading and speaking times.",
    metaTitle: "Content Length Analyzer – Word, Char & Reading Time | ToolVedika",
    metaDescription:
      "Analyze word count, character count, paragraph distribution, and estimated reading and speaking time for articles and web pages.",
    keywords: ["content length analyzer", "word count", "reading time calculator"],
    processingMode: "analyzer",
    relatedSlugs: ["readability-score-checker", "seo-content-analyzer", "keyword-frequency-analyzer"],
    howToUse: [
      "Paste plain text or HTML into the editor.",
      "Inspect instant word, character, sentence, and paragraph counts plus reading/speaking time.",
    ],
    examples: [
      {
        title: "Blog Post Length Check",
        summary: "Shows 1,240 words, ~6 min reading time (at 200 WPM), and average paragraph length.",
      },
    ],
    benefits: [
      "Estimates both reading time (200 WPM) and speaking time (130 WPM).",
      "Handles Unicode text accurately.",
    ],
    faqs: [
      {
        question: "Is longer content always better for SEO?",
        answer: "No. Content should be as long as needed to thoroughly answer the user's question without unnecessary fluff.",
      },
    ],
  },
];
