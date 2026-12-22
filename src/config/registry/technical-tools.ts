import type { SeoToolDefinition } from "../tools.types";

export const technicalTools: SeoToolDefinition[] = [
  {
    id: "robots-txt-generator",
    name: "Robots.txt Generator",
    slug: "robots-txt-generator",
    category: "technical-seo",
    icon: "FileCode2",
    description:
      "Create valid robots.txt files with multiple User-agent groups, Allow/Disallow rules, Sitemap URLs, and custom directives.",
    metaTitle: "Robots.txt Generator – Create Crawl Directives | ToolVedika",
    metaDescription:
      "Generate a standards-compliant robots.txt file with multiple user agents, Allow and Disallow paths, Sitemap declarations, and download as robots.txt.",
    keywords: ["robots.txt generator", "create robots.txt", "crawler directives"],
    popular: true,
    processingMode: "generator",
    relatedSlugs: ["robots-txt-validator", "robots-txt-rule-tester", "xml-sitemap-generator"],
    howToUse: [
      "Add one or more User-agent blocks (e.g., *, Googlebot, Bingbot).",
      "Add Allow and Disallow path rules (starting with /) for each block.",
      "Add one or more Sitemap URLs and any custom directives.",
      "Copy the output or download it directly as robots.txt.",
    ],
    examples: [
      {
        title: "Standard Blog / Marketing Site",
        summary: "Allows all crawlers except /admin/ and /search, and declares https://example.com/sitemap.xml.",
      },
    ],
    benefits: [
      "Supports multiple User-agent sections in a clean visual builder.",
      "Warns about common syntax mistakes such as relative sitemap URLs.",
      "One-click download as robots.txt.",
    ],
    faqs: [
      {
        question: "Does robots.txt prevent pages from being indexed?",
        answer: "Robots.txt controls crawling, not indexing. If a blocked URL is linked from elsewhere, it may still appear in search results without a snippet. Use meta noindex for pages you want excluded from the index.",
      },
    ],
  },
  {
    id: "robots-txt-validator",
    name: "Robots.txt Validator",
    slug: "robots-txt-validator",
    category: "technical-seo",
    icon: "ShieldCheck",
    description:
      "Validate robots.txt syntax, check User-agent grouping, Sitemap URLs, Crawl-delay usage, and detect common directive errors.",
    metaTitle: "Robots.txt Validator – Syntax & Directive Checker | ToolVedika",
    metaDescription:
      "Paste or upload a robots.txt file to validate syntax, detect orphan rules, check Sitemap URLs, and spot unintended Disallow: / blocks.",
    keywords: ["robots.txt validator", "check robots.txt", "robots syntax checker"],
    processingMode: "validator",
    relatedSlugs: ["robots-txt-generator", "robots-txt-rule-tester", "meta-robots-tag-generator"],
    howToUse: [
      "Paste your robots.txt content or upload a robots.txt file.",
      "Click Validate Robots.txt to inspect syntax line by line.",
      "Review errors, warnings (such as Disallow: / blocking the entire site), and parsed rule groups.",
    ],
    examples: [
      {
        title: "Catch Accidental Sitewide Block",
        summary: "Immediately flags `Disallow: /` under `User-agent: *` as a critical warning.",
      },
    ],
    benefits: [
      "Line-by-line syntax diagnostics with clear explanations.",
      "Notes that Google ignores Crawl-delay while Bing/Yandex may honor it.",
    ],
    faqs: [
      {
        question: "Where must robots.txt be hosted?",
        answer: "It must be placed at the root of your host (e.g., https://example.com/robots.txt), not in a subdirectory.",
      },
    ],
  },
  {
    id: "robots-txt-rule-tester",
    name: "Robots.txt Rule Tester",
    slug: "robots-txt-rule-tester",
    category: "technical-seo",
    icon: "FlaskConical",
    description:
      "Test whether a specific URL path is Allowed or Disallowed for a given User-agent using RFC 9309 longest-match precedence.",
    metaTitle: "Robots.txt Rule Tester – Test URL Crawl Rules | ToolVedika",
    metaDescription:
      "Test URL paths against your robots.txt rules for Googlebot, Bingbot, or * using standard wildcard (*, $) and longest-match precedence.",
    keywords: ["robots.txt tester", "test robots rules", "rfc 9309 tester"],
    processingMode: "validator",
    relatedSlugs: ["robots-txt-validator", "robots-txt-generator", "url-structure-analyzer"],
    howToUse: [
      "Paste your robots.txt content.",
      "Enter a User-agent (e.g., Googlebot) and a URL or path (e.g., /blog/post?ref=1).",
      "See whether the path is Allowed or Disallowed and which exact rule line matched.",
    ],
    examples: [
      {
        title: "Wildcard & End-Anchor Test",
        summary: "Tests `Disallow: /*.pdf$` against `/docs/guide.pdf` and `/docs/guide.pdf?download=1`.",
      },
    ],
    benefits: [
      "Implements RFC 9309 longest-match rule precedence (with Allow winning on equal length).",
      "Supports `*` wildcard and `$` end-of-URL anchor matching.",
    ],
    faqs: [
      {
        question: "How are conflicting Allow and Disallow rules resolved?",
        answer: "Under Google's and RFC 9309's rules, the most specific (longest matching path) rule wins. If Allow and Disallow match with equal length, Allow takes precedence.",
      },
    ],
  },
  {
    id: "xml-sitemap-generator",
    name: "XML Sitemap Generator",
    slug: "xml-sitemap-generator",
    category: "technical-seo",
    icon: "Network",
    description:
      "Build valid, XML-escaped sitemap.xml files from manual or bulk URL lists with lastmod dates, duplicate detection, and download.",
    metaTitle: "XML Sitemap Generator – Create Valid sitemap.xml | ToolVedika",
    metaDescription:
      "Generate clean, XML-escaped sitemap.xml files from manual or bulk URLs with lastmod dates, duplicate URL detection, and 50,000-URL limit checks.",
    keywords: ["xml sitemap generator", "create sitemap.xml", "sitemap builder"],
    popular: true,
    processingMode: "generator",
    relatedSlugs: ["xml-sitemap-validator", "html-sitemap-generator", "robots-txt-generator"],
    howToUse: [
      "Add URLs manually or paste a bulk list of absolute https:// URLs.",
      "Optionally set lastmod dates (YYYY-MM-DD) or enable optional changefreq/priority.",
      "Review any duplicate or invalid URLs, then copy or download sitemap.xml.",
    ],
    examples: [
      {
        title: "Static Site Sitemap",
        summary: "Generates a clean <urlset> with <loc> and <lastmod> for up to 50,000 URLs.",
      },
    ],
    benefits: [
      "Properly XML-escapes &, <, >, quotes, and apostrophes inside URLs.",
      "Detects duplicate URLs and non-absolute URLs automatically.",
      "Clearly notes that Google ignores optional <priority> and <changefreq> tags.",
    ],
    faqs: [
      {
        question: "Does Google use <priority> and <changefreq> in XML sitemaps?",
        answer: "No. Google has stated that it ignores <priority> and <changefreq> values; <loc> and accurate <lastmod> dates are what matter.",
      },
    ],
  },
  {
    id: "xml-sitemap-validator",
    name: "XML Sitemap Validator",
    slug: "xml-sitemap-validator",
    category: "technical-seo",
    icon: "FileCheck2",
    description:
      "Validate pasted or uploaded sitemap.xml files for XML syntax, sitemaps.org schema structure, duplicate URLs, and 50MB/50,000 limits.",
    metaTitle: "XML Sitemap Validator – Check sitemap.xml Syntax | ToolVedika",
    metaDescription:
      "Validate XML sitemaps and sitemap index files locally for well-formed XML, valid <loc> URLs, ISO dates, and duplicate entries.",
    keywords: ["xml sitemap validator", "validate sitemap.xml", "sitemap checker"],
    processingMode: "validator",
    relatedSlugs: ["xml-sitemap-generator", "robots-txt-validator", "html-sitemap-generator"],
    howToUse: [
      "Paste your sitemap.xml content or upload an .xml file.",
      "Click Validate Sitemap to parse the XML safely in your browser.",
      "Review URL count, duplicate <loc> entries, invalid dates, and unescaped characters.",
    ],
    examples: [
      {
        title: "Debug Sitemap Parse Error",
        summary: "Spots unescaped `&` in query URLs or invalid `lastmod` date formats.",
      },
    ],
    benefits: [
      "Supports both standard <urlset> sitemaps and <sitemapindex> files.",
      "Parses XML safely in the browser without external entity (XXE) execution.",
    ],
    faqs: [
      {
        question: "What are the size limits for a single XML sitemap?",
        answer: "A single sitemap file must not exceed 50,000 URLs or 50 MB uncompressed.",
      },
    ],
  },
  {
    id: "html-sitemap-generator",
    name: "HTML Sitemap Generator",
    slug: "html-sitemap-generator",
    category: "technical-seo",
    icon: "ListChecks",
    description:
      "Convert a list of URLs or page title + URL pairs into a clean, accessible HTML sitemap grouped by path or section.",
    metaTitle: "HTML Sitemap Generator – Accessible Site Directory | ToolVedika",
    metaDescription:
      "Generate a semantic, accessible HTML sitemap page from your URLs or title|url pairs with optional path grouping.",
    keywords: ["html sitemap generator", "site map html", "internal linking sitemap"],
    processingMode: "generator",
    relatedSlugs: ["xml-sitemap-generator", "internal-link-analyzer", "seo-friendly-url-generator"],
    howToUse: [
      "Paste URLs (or `Title | URL` pairs, one per line).",
      "Choose whether to group links by top-level URL folder and sort alphabetically.",
      "Copy the semantic HTML snippet or download it as sitemap.html.",
    ],
    examples: [
      {
        title: "User-Facing Sitemap Page",
        summary: "Outputs clean <nav> and <ul> lists grouped by /blog/, /tools/, and /docs/.",
      },
    ],
    benefits: [
      "Produces accessible, semantic HTML with proper escaping.",
      "Supports automatic grouping by URL path segment.",
    ],
    faqs: [
      {
        question: "Do I still need an HTML sitemap if I have an XML sitemap?",
        answer: "XML sitemaps are for search engines, while HTML sitemaps help human visitors and improve internal link discovery on large sites.",
      },
    ],
  },
  {
    id: "hreflang-tag-generator",
    name: "Hreflang Tag Generator",
    slug: "hreflang-tag-generator",
    category: "technical-seo",
    icon: "Languages",
    description:
      "Generate valid rel=\"alternate\" hreflang HTML link tags or XML sitemap xhtml:link entries for multilingual and regional sites.",
    metaTitle: "Hreflang Tag Generator – Multilingual SEO Tags | ToolVedika",
    metaDescription:
      "Create valid hreflang HTML <link> tags and XML sitemap annotations using ISO 639-1 language and ISO 3166-1 Alpha-2 region codes.",
    keywords: ["hreflang generator", "multilingual seo", "international seo tags"],
    processingMode: "generator",
    relatedSlugs: ["hreflang-tag-validator", "canonical-tag-generator", "xml-sitemap-generator"],
    howToUse: [
      "Add each language/region variant (e.g., en, en-US, es-ES, x-default) and its absolute URL.",
      "Select output format: HTML <head> link tags or XML sitemap xhtml:link block.",
      "Copy the generated tags and ensure every alternate page links back reciprocally.",
    ],
    examples: [
      {
        title: "US, UK & Global Default",
        summary: "Generates en-US, en-GB, and x-default alternate link tags.",
      },
    ],
    benefits: [
      "Includes common ISO 639-1 language and ISO 3166-1 region presets.",
      "Supports x-default fallback configuration.",
    ],
    faqs: [
      {
        question: "Do hreflang tags need to be bidirectional?",
        answer: "Yes. If Page A links to Page B with hreflang, Page B must also link back to Page A (and to itself) for search engines to honor the annotation.",
      },
    ],
  },
  {
    id: "hreflang-tag-validator",
    name: "Hreflang Tag Validator",
    slug: "hreflang-tag-validator",
    category: "technical-seo",
    icon: "CheckCheck",
    description:
      "Validate hreflang tags inside pasted HTML or link snippets for ISO language/region codes, duplicates, relative URLs, and self-references.",
    metaTitle: "Hreflang Tag Validator – Check Language & Region Codes | ToolVedika",
    metaDescription:
      "Inspect hreflang <link> annotations in HTML for invalid language/region codes (like en-UK), duplicate codes, and relative URLs.",
    keywords: ["hreflang validator", "hreflang checker", "international seo validator"],
    processingMode: "validator",
    relatedSlugs: ["hreflang-tag-generator", "meta-tag-analyzer", "canonical-tag-generator"],
    howToUse: [
      "Paste HTML <head> or full page source code containing hreflang <link> tags.",
      "Optionally enter the current page URL to verify self-referencing hreflang presence.",
      "Review validation results for code syntax, duplicates, and URL format.",
    ],
    examples: [
      {
        title: "Catch Common en-UK Mistake",
        summary: "Flags `en-UK` and suggests the valid ISO 3166-1 code `en-GB`.",
      },
    ],
    benefits: [
      "Catches common mistakes like `en-UK` (instead of `en-GB`) or underscores (`en_US`).",
      "Checks for duplicate hreflang values and missing self-referential tags.",
    ],
    faqs: [
      {
        question: "Why is en-UK invalid in hreflang?",
        answer: "ISO 3166-1 Alpha-2 uses `GB` for the United Kingdom, not `UK`, so the correct hreflang code is `en-GB`.",
      },
    ],
  },
  {
    id: "redirect-rule-generator",
    name: "Redirect Rule Generator",
    slug: "redirect-rule-generator",
    category: "technical-seo",
    icon: "ArrowRightLeft",
    description:
      "Generate 301 and 302 redirect rules simultaneously for Cloudflare Pages (_redirects), Apache (.htaccess), Nginx, and Netlify.",
    metaTitle: "Redirect Rule Generator – 301/302 for Cloudflare, Apache & Nginx | ToolVedika",
    metaDescription:
      "Convert old-to-new URL mappings into clean 301 or 302 redirect rules for Cloudflare Pages _redirects, Apache .htaccess, and Nginx.",
    keywords: ["redirect rule generator", "301 redirect", "cloudflare _redirects"],
    processingMode: "generator",
    relatedSlugs: ["htaccess-redirect-generator", "nginx-redirect-generator", "url-structure-analyzer"],
    howToUse: [
      "Enter one or more `source-path -> target-url` pairs (or bulk paste).",
      "Choose HTTP status code (301 Permanent or 302 Temporary) and target platform.",
      "Copy or download the formatted redirect rules.",
    ],
    examples: [
      {
        title: "Site Migration Mapping",
        summary: "Converts 20 legacy URLs into Cloudflare Pages `_redirects` or `.htaccess` rules in one click.",
      },
    ],
    benefits: [
      "Supports bulk redirect lists and multiple server formats.",
      "Detects self-redirect loops (source === destination).",
    ],
    faqs: [
      {
        question: "When should I use 301 vs 302?",
        answer: "Use 301 for permanent URL moves so search engines consolidate signals to the new URL; use 302 for temporary redirects.",
      },
    ],
  },
  {
    id: "htaccess-redirect-generator",
    name: ".htaccess Redirect Generator",
    slug: "htaccess-redirect-generator",
    category: "technical-seo",
    icon: "Server",
    description:
      "Generate Apache .htaccess rules for single 301/302 redirects, HTTP-to-HTTPS, www/non-www canonicalization, and trailing slashes.",
    metaTitle: ".htaccess Redirect Generator – Apache Rewrite Rules | ToolVedika",
    metaDescription:
      "Build Apache .htaccess 301 redirect rules, HTTPS enforcement, www/non-www canonicalization, and directory moves.",
    keywords: ["htaccess redirect generator", "apache 301 redirect", "mod_rewrite"],
    processingMode: "generator",
    relatedSlugs: ["nginx-redirect-generator", "redirect-rule-generator", "canonical-tag-generator"],
    howToUse: [
      "Choose a preset (Page Redirect, HTTPS Force, www ↔ non-www, Domain Migration) or add custom rules.",
      "Fill in your domain and source/target paths.",
      "Copy the mod_rewrite / Redirect rules for your Apache .htaccess file.",
    ],
    examples: [
      {
        title: "Force HTTPS + Non-WWW",
        summary: "Generates RewriteEngine On rules to consolidate http://www.example.com to https://example.com.",
      },
    ],
    benefits: [
      "Properly escapes regex metacharacters in RewriteRule patterns.",
      "Includes clear comments explaining each rule block.",
    ],
    faqs: [
      {
        question: "Does Cloudflare Pages use .htaccess?",
        answer: "No, .htaccess is for Apache servers. For Cloudflare Pages, use the Redirect Rule Generator's `_redirects` format.",
      },
    ],
  },
  {
    id: "nginx-redirect-generator",
    name: "Nginx Redirect Generator",
    slug: "nginx-redirect-generator",
    category: "technical-seo",
    icon: "Terminal",
    description:
      "Generate clean Nginx `return 301` and `rewrite` directives for URL moves, domain canonicalization, and HTTPS enforcement.",
    metaTitle: "Nginx Redirect Generator – 301 Server Block Rules | ToolVedika",
    metaDescription:
      "Create fast Nginx 301/302 redirect blocks, exact-match location rules, and www/HTTPS server blocks.",
    keywords: ["nginx redirect generator", "nginx 301", "nginx return 301"],
    processingMode: "generator",
    relatedSlugs: ["htaccess-redirect-generator", "redirect-rule-generator", "canonical-tag-generator"],
    howToUse: [
      "Select redirect mode (Exact Path, Prefix/Regex, Domain/HTTPS canonicalization).",
      "Enter source and destination URLs and status code (301 or 302).",
      "Copy the generated Nginx `location` or `server` block.",
    ],
    examples: [
      {
        title: "Exact Path 301 in Nginx",
        summary: "Outputs `location = /old-page/ { return 301 /new-page/; }`.",
      },
    ],
    benefits: [
      "Prefers `return 301` over slower `rewrite` rules where applicable.",
      "Supports bulk path-to-path generation.",
    ],
    faqs: [
      {
        question: "Why is `return 301` preferred in Nginx?",
        answer: "Nginx evaluates `return` directly without running regex substitutions when an exact path matches, making it cleaner and faster.",
      },
    ],
  },
  {
    id: "url-parameter-cleaner",
    name: "URL Parameter Cleaner",
    slug: "url-parameter-cleaner",
    category: "technical-seo",
    icon: "Eraser",
    description:
      "Strip UTM, fbclid, gclid, or custom tracking query parameters from single or bulk URLs while preserving functional parameters.",
    metaTitle: "URL Parameter Cleaner – Strip Tracking Query Params | ToolVedika",
    metaDescription:
      "Remove utm_*, fbclid, gclid, and custom query parameters from single or bulk URLs cleanly in your browser.",
    keywords: ["url parameter cleaner", "strip utm parameters", "clean urls"],
    processingMode: "utility",
    relatedSlugs: ["utm-parameter-parser", "canonical-tag-generator", "url-structure-analyzer"],
    howToUse: [
      "Paste one or more URLs containing query parameters.",
      "Choose whether to strip common tracking parameters (utm_*, gclid, fbclid, mc_cid) or all query parameters.",
      "Optionally specify custom parameter names to remove or keep.",
    ],
    examples: [
      {
        title: "Clean Marketing Links",
        summary: "Turns `?id=42&utm_source=x&fbclid=123` into `?id=42` while keeping functional IDs.",
      },
    ],
    benefits: [
      "Preserves non-tracking functional query parameters when desired.",
      "Supports bulk URL cleaning.",
    ],
    faqs: [
      {
        question: "Should I strip all query parameters for canonical URLs?",
        answer: "Only strip tracking or session parameters. Keep parameters that genuinely change page content, such as product IDs or pagination if indexed separately.",
      },
    ],
  },
  {
    id: "seo-friendly-url-generator",
    name: "SEO-Friendly URL Generator",
    slug: "seo-friendly-url-generator",
    category: "technical-seo",
    icon: "Link",
    description:
      "Convert page titles or messy strings into clean, lowercase, hyphenated URL slugs with optional stop-word removal.",
    metaTitle: "SEO-Friendly URL Generator – Clean Slug Builder | ToolVedika",
    metaDescription:
      "Turn article titles into clean, readable, lowercase URL slugs with hyphenation, accent folding, and optional stop-word removal.",
    keywords: ["seo friendly url generator", "url slug generator", "clean slug"],
    processingMode: "generator",
    relatedSlugs: ["url-structure-analyzer", "canonical-tag-generator", "meta-title-generator"],
    howToUse: [
      "Enter one or more page titles or raw strings (one per line for bulk slugs).",
      "Toggle options: remove stop words, transliterate accents, set max slug length, and optionally prepend a base URL.",
      "Copy the clean slug or full URL.",
    ],
    examples: [
      {
        title: "Blog Post Slug",
        summary: "Converts '10 Best Ways to Improve Your Site's SEO in 2026!' to `10-best-ways-improve-sites-seo-2026`.",
      },
    ],
    benefits: [
      "Normalizes Unicode accents (e.g., café → cafe) and strips punctuation.",
      "Supports bulk title-to-slug conversion.",
    ],
    faqs: [
      {
        question: "Should URLs use hyphens or underscores?",
        answer: "Google recommends using hyphens (-) rather than underscores (_) to separate words in URLs.",
      },
    ],
  },
  {
    id: "url-structure-analyzer",
    name: "URL Structure Analyzer",
    slug: "url-structure-analyzer",
    category: "technical-seo",
    icon: "Split",
    description:
      "Inspect URLs for protocol, hostname, path depth, uppercase characters, underscores, query parameters, and length.",
    metaTitle: "URL Structure Analyzer – Inspect URL SEO Hygiene | ToolVedika",
    metaDescription:
      "Analyze single or bulk URLs for HTTPS usage, folder depth, uppercase letters, underscores, special characters, and query parameters.",
    keywords: ["url structure analyzer", "url seo checker", "inspect url"],
    processingMode: "analyzer",
    relatedSlugs: ["seo-friendly-url-generator", "url-parameter-cleaner", "canonical-tag-generator"],
    howToUse: [
      "Paste one or more full URLs (one per line).",
      "Click Analyze URLs to inspect protocol, path segments, depth, length, and formatting issues.",
    ],
    examples: [
      {
        title: "Audit Legacy URLs",
        summary: "Flags `http://`, uppercase `/Blog_Post/`, and deep 6-level paths.",
      },
    ],
    benefits: [
      "Breaks down protocol, host, path segments, query keys, and fragment.",
      "Supports bulk URL auditing.",
    ],
    faqs: [
      {
        question: "What makes a URL structure SEO-friendly?",
        answer: "Use HTTPS, lowercase letters, hyphens between words, concise descriptive paths, and avoid unnecessary query parameters or session IDs.",
      },
    ],
  },
  {
    id: "internal-link-analyzer",
    name: "Internal Link Analyzer",
    slug: "internal-link-analyzer",
    category: "technical-seo",
    icon: "GitFork",
    description:
      "Extract and categorize internal links from pasted HTML source code, checking anchor text, rel attributes, and fragment/hash links.",
    metaTitle: "Internal Link Analyzer – Inspect HTML Internal Links | ToolVedika",
    metaDescription:
      "Analyze internal links in pasted HTML or uploaded files: inspect hrefs, anchor text, nofollow attributes, and empty anchors.",
    keywords: ["internal link analyzer", "html internal links", "anchor audit"],
    processingMode: "analyzer",
    relatedSlugs: ["external-link-extractor", "anchor-text-analyzer", "html-link-extractor"],
    howToUse: [
      "Enter your site's base domain (e.g., https://example.com) so absolute and relative internal links are classified accurately.",
      "Paste HTML source code or upload an .html file.",
      "Review all internal links, duplicate targets, empty anchor texts, and rel attributes.",
    ],
    examples: [
      {
        title: "Audit Article Internal Links",
        summary: "Finds 14 internal links, flags 1 generic 'click here' anchor, and spots 1 internal nofollow link.",
      },
    ],
    benefits: [
      "Resolves relative paths against your specified base URL.",
      "Identifies empty anchors, image-only links without alt text, and internal nofollow usage.",
    ],
    faqs: [
      {
        question: "Should internal links use rel=\"nofollow\"?",
        answer: "Generally no—unless pointing to login/cart or untrusted user-generated pages, internal links should allow crawlers to follow them normally.",
      },
    ],
  },
  {
    id: "external-link-extractor",
    name: "External Link Extractor",
    slug: "external-link-extractor",
    category: "technical-seo",
    icon: "ExternalLink",
    description:
      "Extract all outbound external links from pasted HTML, inspect rel attributes (nofollow, sponsored, ugc, noopener), and export as CSV.",
    metaTitle: "External Link Extractor – Outbound Link Inspector | ToolVedika",
    metaDescription:
      "Extract external outbound links from HTML source code, inspect rel attributes and target domains, and export URLs or CSV.",
    keywords: ["external link extractor", "outbound links", "nofollow link checker"],
    processingMode: "analyzer",
    relatedSlugs: ["internal-link-analyzer", "html-link-extractor", "anchor-text-analyzer"],
    howToUse: [
      "Enter your site's base URL so outbound links can be separated from internal links.",
      "Paste HTML source code or upload an .html file.",
      "Filter by domain or rel attribute and copy or download the extracted links.",
    ],
    examples: [
      {
        title: "Check Sponsored & Affiliate Links",
        summary: "Lists all outbound domains and highlights whether `rel=\"sponsored\"` or `rel=\"nofollow\"` is set.",
      },
    ],
    benefits: [
      "Groups outbound links by destination domain.",
      "Checks security attributes (`noopener`, `noreferrer`) alongside SEO rel values.",
    ],
    faqs: [
      {
        question: "When should I use rel=\"sponsored\" or rel=\"ugc\"?",
        answer: "Use `rel=\"sponsored\"` for paid/affiliate links and `rel=\"ugc\"` for user-generated content links such as comments or forum posts.",
      },
    ],
  },
];
