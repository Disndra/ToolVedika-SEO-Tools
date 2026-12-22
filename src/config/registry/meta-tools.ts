import type { SeoToolDefinition } from "../tools.types";

export const metaTools: SeoToolDefinition[] = [
  {
    id: "meta-tag-generator",
    name: "Meta Tag Generator",
    slug: "meta-tag-generator",
    category: "meta-tags-serp",
    icon: "Code2",
    description:
      "Generate valid, HTML-escaped title, meta description, canonical, robots, Open Graph, and Twitter Card tags in one place.",
    metaTitle: "Meta Tag Generator – Free HTML Meta, OG & Twitter Tags | ToolVedika",
    metaDescription:
      "Create valid, properly escaped HTML meta tags including title, description, canonical URL, robots directives, Open Graph, and Twitter Card tags.",
    keywords: ["meta tag generator", "html meta tags", "open graph", "twitter card", "canonical"],
    popular: true,
    processingMode: "generator",
    relatedSlugs: ["meta-tag-analyzer", "serp-preview", "open-graph-generator", "twitter-card-generator"],
    howToUse: [
      "Enter your page title, meta description, canonical URL, author, and primary language.",
      "Choose your robots indexing directives (index/noindex, follow/nofollow).",
      "Optionally fill in Open Graph and Twitter Card fields or copy them from your title and description.",
      "Copy the generated HTML <head> snippet or download it as an HTML file.",
    ],
    examples: [
      {
        title: "Blog Article Page",
        summary: "Generates title, 150-character description, canonical link, index/follow robots, and og:type='article' tags.",
      },
      {
        title: "Noindex Utility Page",
        summary: "Outputs meta robots='noindex, nofollow' alongside standard title and charset tags for internal pages.",
      },
    ],
    benefits: [
      "Automatically escapes special characters (&, <, >, quotes) to prevent broken HTML attributes.",
      "Combines standard SEO, Open Graph, and Twitter Card tags in a single pass.",
      "Live character count indicators help keep titles and descriptions concise.",
    ],
    faqs: [
      {
        question: "Do meta keywords still matter for Google?",
        answer: "Google does not use the meta keywords tag for search ranking. This generator focuses on tags that search engines and social platforms actually read.",
      },
      {
        question: "Should I include a canonical URL on every page?",
        answer: "Yes, a self-referencing canonical URL helps search engines understand your preferred URL when query parameters or trailing slashes vary.",
      },
    ],
  },
  {
    id: "meta-tag-analyzer",
    name: "Meta Tag Analyzer",
    slug: "meta-tag-analyzer",
    category: "meta-tags-serp",
    icon: "SearchCheck",
    description:
      "Inspect pasted HTML or uploaded HTML files for title, meta description, canonical, robots, viewport, Open Graph, and Twitter tags.",
    metaTitle: "Meta Tag Analyzer – Inspect HTML Head Metadata | ToolVedika",
    metaDescription:
      "Paste HTML source code or upload an HTML file to inspect title tags, meta descriptions, canonical links, robots directives, and social metadata.",
    keywords: ["meta tag analyzer", "html meta inspector", "check meta tags", "head tag checker"],
    processingMode: "analyzer",
    relatedSlugs: ["meta-tag-generator", "open-graph-analyzer", "html-seo-audit", "serp-preview"],
    howToUse: [
      "Paste your webpage's HTML source code, upload an .html file, or fetch a CORS-enabled URL.",
      "Click Analyze Meta Tags to parse the <head> section in your browser.",
      "Review extracted tag values, character lengths, and missing or duplicate tag warnings.",
    ],
    examples: [
      {
        title: "Audit a Landing Page <head>",
        summary: "Detects missing canonical link, duplicate meta descriptions, or missing viewport tag.",
      },
      {
        title: "Verify Social Sharing Tags",
        summary: "Lists all og:* and twitter:* tags side by side with standard SEO meta tags.",
      },
    ],
    benefits: [
      "Parses HTML locally using the browser's DOMParser without uploading source code to any server.",
      "Flags common issues like missing title, empty description, or noindex directives.",
      "Works on local HTML builds before deployment.",
    ],
    faqs: [
      {
        question: "Why can't I fetch any external URL directly?",
        answer: "Browsers enforce CORS (Cross-Origin Resource Sharing) security policies. If a target site does not send CORS headers, paste the page source (Ctrl+U) or upload the saved HTML file instead.",
      },
      {
        question: "Does this execute scripts in my pasted HTML?",
        answer: "No. HTML is parsed safely with DOMParser in an inert document context without executing scripts.",
      },
    ],
  },
  {
    id: "meta-title-generator",
    name: "Meta Title Generator",
    slug: "meta-title-generator",
    category: "meta-tags-serp",
    icon: "Heading1",
    description:
      "Create structured, length-checked SEO title tag variations from your topic, primary keyword, and brand name.",
    metaTitle: "Meta Title Generator – Create SEO Title Variations | ToolVedika",
    metaDescription:
      "Generate clean, length-checked SEO page title variations from your topic, primary keyword, and brand name with pixel-width estimates.",
    keywords: ["meta title generator", "seo title generator", "title tag ideas", "page title"],
    processingMode: "generator",
    relatedSlugs: ["meta-title-length-checker", "meta-description-generator", "serp-preview"],
    howToUse: [
      "Enter your primary keyword or topic, optional audience/year/modifier, and brand name.",
      "Select a separator style (pipe |, hyphen -, or colon :) and tone.",
      "Click Generate Titles to review multiple variations with character and pixel-width estimates.",
      "Copy your preferred title or open it in the SERP Preview.",
    ],
    examples: [
      {
        title: "Product Category Page",
        summary: "Combines 'Running Shoes', 'Lightweight & Cushioned', and brand name into concise titles under 60 characters.",
      },
      {
        title: "How-To Guide",
        summary: "Generates actionable guide titles with optional year and clear value proposition.",
      },
    ],
    benefits: [
      "Produces deterministic, template-based title variations without AI hallucinations.",
      "Shows estimated pixel width alongside character count for each suggestion.",
      "One-click copy for immediate use in your CMS or HTML.",
    ],
    faqs: [
      {
        question: "What is the recommended length for a meta title?",
        answer: "Keeping titles around 50–60 characters (roughly under 580–600px) reduces the chance of truncation in desktop search results.",
      },
      {
        question: "Does Google always display my exact title tag?",
        answer: "No. Google may rewrite titles in search results based on the user's query, headings, or anchor text.",
      },
    ],
  },
  {
    id: "meta-description-generator",
    name: "Meta Description Generator",
    slug: "meta-description-generator",
    category: "meta-tags-serp",
    icon: "AlignLeft",
    description:
      "Compose clear, compelling meta description variations tailored to your page type, keyword, and call to action.",
    metaTitle: "Meta Description Generator – Craft Search Snippets | ToolVedika",
    metaDescription:
      "Build concise, length-checked meta descriptions for articles, product pages, and tools with character and pixel-width feedback.",
    keywords: ["meta description generator", "seo description", "snippet writer"],
    processingMode: "generator",
    relatedSlugs: ["meta-description-length-checker", "meta-title-generator", "serp-preview"],
    howToUse: [
      "Enter your page topic, primary keyword, key benefit, and optional call to action.",
      "Choose the page type (Article, Tool, Product, or Service).",
      "Generate multiple description drafts and check their 120–160 character fit.",
    ],
    examples: [
      {
        title: "SaaS Feature Page",
        summary: "Drafts a 148-character summary highlighting the core capability and free trial CTA.",
      },
      {
        title: "Tutorial Article",
        summary: "Creates an informative summary stating what the reader will learn step by step.",
      },
    ],
    benefits: [
      "Encourages natural, readable copy without keyword stuffing.",
      "Tracks character count and estimated desktop/mobile truncation thresholds.",
      "Outputs ready-to-paste <meta name=\"description\"> HTML.",
    ],
    faqs: [
      {
        question: "Are meta descriptions a direct ranking factor?",
        answer: "Google has stated that meta descriptions are not a direct ranking signal, but a clear description can improve click-through rate when shown in search results.",
      },
      {
        question: "How long should a meta description be?",
        answer: "Aim for roughly 120–155 characters so the core message fits on both desktop and mobile snippets.",
      },
    ],
  },
  {
    id: "meta-title-length-checker",
    name: "Meta Title Length Checker",
    slug: "meta-title-length-checker",
    category: "meta-tags-serp",
    icon: "Ruler",
    description:
      "Measure meta title character count, word count, and estimated Google SERP pixel width in real time.",
    metaTitle: "Meta Title Length Checker – Character & Pixel Width | ToolVedika",
    metaDescription:
      "Check your SEO title tag length by character count and estimated pixel width to avoid truncation in Google search results.",
    keywords: ["title length checker", "meta title pixel width", "seo title counter"],
    processingMode: "analyzer",
    relatedSlugs: ["meta-description-length-checker", "serp-preview", "meta-title-generator"],
    howToUse: [
      "Type or paste one or more page titles (one per line for bulk checking).",
      "View instant character count, word count, and estimated pixel width (Arial 20px approximation).",
      "Adjust phrasing until the status indicator shows an optimal fit.",
    ],
    examples: [
      {
        title: "Single Title Check",
        summary: "Measures 'Free Online SEO Tools | ToolVedika' at 35 characters (~320px).",
      },
      {
        title: "Bulk Title Audit",
        summary: "Paste 10 page titles at once to spot which ones exceed ~580px.",
      },
    ],
    benefits: [
      "Estimates pixel width using character-width metrics, not just raw character count.",
      "Supports single and multi-line bulk title checks.",
      "Highlights wide characters like W, M, and uppercase letters accurately.",
    ],
    faqs: [
      {
        question: "Why does pixel width matter more than character count?",
        answer: "Search engines truncate titles based on rendered pixel width. A 55-character title in ALL CAPS is much wider than 55 lowercase characters.",
      },
      {
        question: "Is the pixel width exact?",
        answer: "It is an estimate based on standard SERP font metrics. Actual rendering varies by device, font, and Google SERP layout tests.",
      },
    ],
  },
  {
    id: "meta-description-length-checker",
    name: "Meta Description Length Checker",
    slug: "meta-description-length-checker",
    category: "meta-tags-serp",
    icon: "TextSelect",
    description:
      "Check meta description character length, word count, and estimated desktop/mobile pixel width before publishing.",
    metaTitle: "Meta Description Length Checker – Pixel & Char Counter | ToolVedika",
    metaDescription:
      "Verify your meta description length in characters and estimated pixels for desktop and mobile search snippets.",
    keywords: ["meta description length", "description pixel checker", "snippet length"],
    processingMode: "analyzer",
    relatedSlugs: ["meta-title-length-checker", "serp-preview", "meta-description-generator"],
    howToUse: [
      "Paste one or more meta descriptions into the input box.",
      "Inspect character count, estimated pixel width, and desktop (~920px) / mobile (~680px) fit.",
      "Refine overly short or long descriptions to keep key information visible.",
    ],
    examples: [
      {
        title: "Mobile-First Snippet Check",
        summary: "Flags descriptions over 120–130 characters that may wrap or truncate on narrow mobile screens.",
      },
    ],
    benefits: [
      "Compares against both desktop and mobile snippet thresholds.",
      "Supports bulk line-by-line checking.",
      "Zero server requests—instant live feedback.",
    ],
    faqs: [
      {
        question: "What happens if my meta description is too long?",
        answer: "Search engines typically truncate it with an ellipsis (...) after the available pixel width, hiding the end of your sentence.",
      },
    ],
  },
  {
    id: "serp-preview",
    name: "Google SERP Preview",
    slug: "serp-preview",
    category: "meta-tags-serp",
    icon: "MonitorSmartphone",
    description:
      "Preview how your title, URL breadcrumb, and meta description may appear in desktop and mobile Google search results.",
    metaTitle: "Google SERP Preview Tool – Desktop & Mobile Snippet | ToolVedika",
    metaDescription:
      "Visualize your page title, URL, and meta description in desktop and mobile Google SERP previews with character and pixel-width indicators.",
    keywords: ["google serp preview", "serp simulator", "snippet preview", "title pixel width"],
    popular: true,
    processingMode: "utility",
    relatedSlugs: ["meta-tag-generator", "meta-title-length-checker", "meta-description-length-checker"],
    howToUse: [
      "Enter your page title, target URL, and meta description.",
      "Optionally add a site name, publish date, or bolded search keyword to see how snippets look.",
      "Switch between Desktop and Mobile views to check wrapping and truncation.",
    ],
    examples: [
      {
        title: "E-Commerce Product Snippet",
        summary: "Previews breadcrumb URL path, 56-character title, and 150-character product description.",
      },
    ],
    benefits: [
      "Side-by-side or toggleable Desktop and Mobile SERP simulation.",
      "Real-time character counters and estimated pixel-width bars.",
      "Includes clear disclaimer that actual Google search appearance may differ.",
    ],
    faqs: [
      {
        question: "Will my live Google result look identical to this preview?",
        answer: "No. Google dynamically adjusts snippets based on the user's query, device, screen size, and may rewrite titles or pull text from page content.",
      },
    ],
  },
  {
    id: "open-graph-generator",
    name: "Open Graph Generator",
    slug: "open-graph-generator",
    category: "meta-tags-serp",
    icon: "Share2",
    description:
      "Generate clean og:title, og:description, og:url, og:image, and og:type HTML meta tags for social link previews.",
    metaTitle: "Open Graph Generator – Create OG Meta Tags | ToolVedika",
    metaDescription:
      "Build valid Open Graph (og:*) meta tags for Facebook, LinkedIn, Slack, and Discord link previews with live card preview.",
    keywords: ["open graph generator", "og meta tags", "social media meta tags"],
    popular: true,
    processingMode: "generator",
    relatedSlugs: ["open-graph-analyzer", "twitter-card-generator", "meta-tag-generator"],
    howToUse: [
      "Select an og:type (website, article, product, profile, etc.).",
      "Fill in og:title, og:description, og:url, og:site_name, and og:image URL.",
      "Preview the social link card and copy the escaped HTML tags.",
    ],
    examples: [
      {
        title: "Blog Post Share Card",
        summary: "Generates og:type='article' with 1200x630 image dimensions and locale tags.",
      },
    ],
    benefits: [
      "Includes optional image width, height, and alt attributes.",
      "Live social card preview helps verify title and description truncation.",
      "All attribute values are properly HTML-escaped.",
    ],
    faqs: [
      {
        question: "What image size works best for Open Graph?",
        answer: "A 1200 × 630 px image (1.91:1 aspect ratio) is widely supported across Facebook, LinkedIn, and messaging apps.",
      },
    ],
  },
  {
    id: "open-graph-analyzer",
    name: "Open Graph Analyzer",
    slug: "open-graph-analyzer",
    category: "meta-tags-serp",
    icon: "Eye",
    description:
      "Extract and validate Open Graph (og:*) and Twitter Card tags from pasted HTML source code or uploaded HTML files.",
    metaTitle: "Open Graph Analyzer – Inspect OG Tags in HTML | ToolVedika",
    metaDescription:
      "Analyze Open Graph metadata in your HTML source code, check required og: properties, and preview how social cards read your tags.",
    keywords: ["open graph analyzer", "og tag checker", "social meta validator"],
    processingMode: "analyzer",
    relatedSlugs: ["open-graph-generator", "meta-tag-analyzer", "twitter-card-generator"],
    howToUse: [
      "Paste HTML source code or upload an .html file.",
      "Click Analyze Open Graph to extract all og:* and twitter:* properties.",
      "Check for missing required properties (og:title, og:type, og:image, og:url).",
    ],
    examples: [
      {
        title: "Debug Missing Social Thumbnail",
        summary: "Highlights when og:image is missing or uses a relative path instead of an absolute HTTPS URL.",
      },
    ],
    benefits: [
      "Checks the four core Open Graph properties plus image dimensions and site name.",
      "Warns about relative image URLs that social crawlers often fail to resolve.",
    ],
    faqs: [
      {
        question: "Why should og:image use an absolute URL?",
        answer: "Social crawlers require full https:// URLs for og:image; relative paths like /img/cover.png often fail to render.",
      },
    ],
  },
  {
    id: "twitter-card-generator",
    name: "Twitter Card Generator",
    slug: "twitter-card-generator",
    category: "meta-tags-serp",
    icon: "MessageSquareShare",
    description:
      "Create valid Twitter/X Card meta tags for summary and summary_large_image cards with live card preview.",
    metaTitle: "Twitter Card Generator – X / Twitter Meta Tags | ToolVedika",
    metaDescription:
      "Generate HTML Twitter Card meta tags (summary, summary_large_image) with @handle validation and live preview.",
    keywords: ["twitter card generator", "x card tags", "twitter:card"],
    processingMode: "generator",
    relatedSlugs: ["open-graph-generator", "meta-tag-generator", "open-graph-analyzer"],
    howToUse: [
      "Choose card type (summary or summary_large_image).",
      "Enter title, description, image URL, image alt text, and optional @site / @creator handles.",
      "Copy the generated <meta name=\"twitter:...\"> HTML snippet.",
    ],
    examples: [
      {
        title: "Large Image Article Card",
        summary: "Outputs twitter:card='summary_large_image' with twitter:image:alt for accessibility.",
      },
    ],
    benefits: [
      "Supports both summary and summary_large_image formats.",
      "Automatically normalizes @username handles.",
      "Includes live visual card preview.",
    ],
    faqs: [
      {
        question: "Does X/Twitter fall back to Open Graph tags?",
        answer: "Yes, X/Twitter can fall back to og:title, og:description, and og:image when twitter:card is specified, though explicit twitter:* tags give clearer control.",
      },
    ],
  },
  {
    id: "canonical-tag-generator",
    name: "Canonical Tag Generator",
    slug: "canonical-tag-generator",
    category: "meta-tags-serp",
    icon: "Link2",
    description:
      "Generate properly formatted <link rel=\"canonical\"> tags and HTTP Link headers to consolidate duplicate URLs.",
    metaTitle: "Canonical Tag Generator – Rel Canonical HTML & Header | ToolVedika",
    metaDescription:
      "Create valid HTML <link rel=\"canonical\"> tags and HTTP Link headers with URL normalization checks.",
    keywords: ["canonical tag generator", "rel canonical", "duplicate content seo"],
    processingMode: "generator",
    relatedSlugs: ["meta-robots-tag-generator", "url-parameter-cleaner", "meta-tag-generator"],
    howToUse: [
      "Enter your preferred canonical URL (must include https:// or http://).",
      "Choose trailing slash and lowercase normalization options if needed.",
      "Copy either the HTML <link> tag or the HTTP Link header format.",
    ],
    examples: [
      {
        title: "Paginated or Filtered Product URL",
        summary: "Normalizes https://example.com/shoes?sort=price to https://example.com/shoes/.",
      },
    ],
    benefits: [
      "Validates that the canonical URL is absolute rather than relative.",
      "Optionally strips tracking/query parameters when generating the canonical target.",
      "Provides both HTML <head> and HTTP header syntax (useful for PDFs).",
    ],
    faqs: [
      {
        question: "Can a canonical URL be a relative path?",
        answer: "While technically allowed in HTML, Google strongly recommends using absolute URLs (including https:// and domain) in rel='canonical'.",
      },
    ],
  },
  {
    id: "meta-robots-tag-generator",
    name: "Meta Robots Tag Generator",
    slug: "meta-robots-tag-generator",
    category: "meta-tags-serp",
    icon: "Bot",
    description:
      "Configure index/noindex, follow/nofollow, snippet, archive, and image-preview directives for meta robots and X-Robots-Tag.",
    metaTitle: "Meta Robots Tag Generator – Indexing Directives | ToolVedika",
    metaDescription:
      "Build valid <meta name=\"robots\"> tags and X-Robots-Tag HTTP headers with snippet, archive, and bot-specific directives.",
    keywords: ["meta robots generator", "noindex tag", "x-robots-tag", "googlebot meta"],
    processingMode: "generator",
    relatedSlugs: ["robots-txt-generator", "canonical-tag-generator", "meta-tag-generator"],
    howToUse: [
      "Select indexing (index or noindex) and link following (follow or nofollow).",
      "Configure optional directives: max-snippet, max-image-preview, max-video-preview, noarchive, nosnippet.",
      "Choose target bot (all robots, googlebot, bingbot) and copy the HTML or HTTP header.",
    ],
    examples: [
      {
        title: "Thank-You / Confirmation Page",
        summary: "Generates <meta name=\"robots\" content=\"noindex, follow\"> so search engines don't index the page.",
      },
    ],
    benefits: [
      "Prevents contradictory directives (e.g., warning if noindex and robots.txt disallow conflict).",
      "Generates both HTML meta tag and X-Robots-Tag header.",
    ],
    faqs: [
      {
        question: "Should I block a noindex page in robots.txt?",
        answer: "No. If a page is blocked in robots.txt, search engines cannot crawl it to see the meta noindex directive.",
      },
    ],
  },
];
