import type { SeoToolDefinition } from "../tools.types";

export const schemaTools: SeoToolDefinition[] = [
  {
    id: "article-schema-generator",
    name: "Article Schema Generator",
    slug: "article-schema-generator",
    category: "schema-structured-data",
    icon: "Newspaper",
    description:
      "Generate valid Article, NewsArticle, or BlogPosting JSON-LD structured data with author, publisher, dates, and image objects.",
    metaTitle: "Article Schema Generator – JSON-LD Markup | ToolVedika",
    metaDescription:
      "Create Schema.org Article, BlogPosting, and NewsArticle JSON-LD structured data with required and recommended properties.",
    keywords: ["article schema generator", "blogposting json-ld", "newsarticle schema"],
    processingMode: "generator",
    relatedSlugs: ["faq-schema-generator", "breadcrumb-schema-generator", "json-ld-schema-validator"],
    howToUse: [
      "Select the Article subtype (Article, BlogPosting, or NewsArticle).",
      "Fill in headline, description, image URL, author, publisher, and ISO publish/modified dates.",
      "Copy the raw JSON-LD or the full <script type=\"application/ld+json\"> tag.",
    ],
    examples: [
      {
        title: "Technical Blog Post",
        summary: "Outputs BlogPosting JSON-LD with Person author, Organization publisher, and datePublished/dateModified.",
      },
    ],
    benefits: [
      "Marks required vs. recommended Schema.org fields clearly.",
      "Generates valid nested Person and Organization objects.",
    ],
    faqs: [
      {
        question: "Does valid Article schema guarantee rich results in Google?",
        answer: "No. Valid Schema.org JSON-LD makes your page eligible for rich results if it also meets Google's Search Essentials and content policies, but appearance is never guaranteed.",
      },
    ],
  },
  {
    id: "faq-schema-generator",
    name: "FAQ Schema Generator",
    slug: "faq-schema-generator",
    category: "schema-structured-data",
    icon: "HelpCircle",
    description:
      "Build Schema.org FAQPage JSON-LD markup by adding unlimited question-and-answer pairs with live JSON validation.",
    metaTitle: "FAQ Schema Generator – FAQPage JSON-LD | ToolVedika",
    metaDescription:
      "Generate valid Schema.org FAQPage JSON-LD structured data with dynamic question and answer items.",
    keywords: ["faq schema generator", "faqpage json-ld", "faq structured data"],
    popular: true,
    processingMode: "generator",
    relatedSlugs: ["article-schema-generator", "json-ld-schema-validator", "breadcrumb-schema-generator"],
    howToUse: [
      "Add question and answer pairs using the dynamic list.",
      "Ensure the questions and answers match visible content on your page.",
      "Copy the JSON-LD or <script> tag or download as .json.",
    ],
    examples: [
      {
        title: "Product Support FAQ",
        summary: "Generates a FAQPage mainEntity array of Question and acceptedAnswer Answer objects.",
      },
    ],
    benefits: [
      "Add, reorder, or remove Q&A items dynamically.",
      "Validates non-empty questions and answers before output.",
    ],
    faqs: [
      {
        question: "Must FAQ schema questions be visible on the page?",
        answer: "Yes. Google's structured data guidelines require that all marked-up FAQ questions and answers are visible to users on the page.",
      },
    ],
  },
  {
    id: "product-schema-generator",
    name: "Product Schema Generator",
    slug: "product-schema-generator",
    category: "schema-structured-data",
    icon: "ShoppingBag",
    description:
      "Create Schema.org Product JSON-LD with brand, SKU, Offer pricing, currency, availability, and optional AggregateRating.",
    metaTitle: "Product Schema Generator – Ecommerce JSON-LD | ToolVedika",
    metaDescription:
      "Generate Schema.org Product JSON-LD structured data with Offer price, currency, availability, brand, SKU, and rating.",
    keywords: ["product schema generator", "ecommerce json-ld", "offer schema"],
    processingMode: "generator",
    relatedSlugs: ["json-ld-schema-validator", "breadcrumb-schema-generator", "organization-schema-generator"],
    howToUse: [
      "Enter product name, description, image URL, brand, and SKU/GTIN.",
      "Configure Offer price, currency (USD, EUR, INR, GBP, etc.), and ItemAvailability.",
      "Optionally include AggregateRating if verified user reviews exist on the page.",
    ],
    examples: [
      {
        title: "In-Stock Retail Product",
        summary: "Outputs Product with nested Brand, Offer (InStock), and AggregateRating.",
      },
    ],
    benefits: [
      "Supports full Schema.org availability URIs (InStock, OutOfStock, PreOrder).",
      "Validates numeric price and rating bounds.",
    ],
    faqs: [
      {
        question: "Should I add AggregateRating if I don't have reviews on the page?",
        answer: "No. Only include rating markup when genuine, visible user reviews exist for that specific product on the page.",
      },
    ],
  },
  {
    id: "organization-schema-generator",
    name: "Organization Schema Generator",
    slug: "organization-schema-generator",
    category: "schema-structured-data",
    icon: "Building2",
    description:
      "Generate Organization JSON-LD markup with official website URL, logo, contactPoint, and sameAs social profile links.",
    metaTitle: "Organization Schema Generator – Brand JSON-LD | ToolVedika",
    metaDescription:
      "Create Schema.org Organization JSON-LD structured data with logo, contact point, and social profile sameAs links.",
    keywords: ["organization schema generator", "brand json-ld", "sameas schema"],
    processingMode: "generator",
    relatedSlugs: ["local-business-schema-generator", "person-schema-generator", "json-ld-schema-validator"],
    howToUse: [
      "Enter organization name, official URL, and logo image URL.",
      "Add social profile URLs (sameAs) and optional customer service contact details.",
      "Copy the generated JSON-LD for your homepage.",
    ],
    examples: [
      {
        title: "SaaS Company Homepage",
        summary: "Outputs Organization schema with logo, email/phone ContactPoint, and GitHub/LinkedIn/X sameAs links.",
      },
    ],
    benefits: [
      "Includes ContactPoint and sameAs array support.",
      "Validates URLs before generating JSON-LD.",
    ],
    faqs: [
      {
        question: "Where should Organization schema be placed?",
        answer: "Typically on your homepage or about page, matching the visible brand name and logo.",
      },
    ],
  },
  {
    id: "local-business-schema-generator",
    name: "Local Business Schema Generator",
    slug: "local-business-schema-generator",
    category: "schema-structured-data",
    icon: "Store",
    description:
      "Generate LocalBusiness JSON-LD with PostalAddress, geo coordinates, phone, priceRange, and openingHoursSpecification.",
    metaTitle: "Local Business Schema Generator – Local SEO JSON-LD | ToolVedika",
    metaDescription:
      "Create Schema.org LocalBusiness JSON-LD structured data with street address, geo coordinates, phone, and opening hours.",
    keywords: ["local business schema", "local seo json-ld", "postaladdress schema"],
    processingMode: "generator",
    relatedSlugs: ["organization-schema-generator", "json-ld-schema-validator", "breadcrumb-schema-generator"],
    howToUse: [
      "Choose a business type (LocalBusiness, Restaurant, Store, MedicalClinic, etc.).",
      "Enter business name, URL, phone, price range, and full PostalAddress.",
      "Optionally add latitude/longitude and opening hours.",
    ],
    examples: [
      {
        title: "Neighborhood Dental Clinic",
        summary: "Generates Dentist JSON-LD with PostalAddress, GeoCoordinates, and Monday–Saturday hours.",
      },
    ],
    benefits: [
      "Builds nested PostalAddress and GeoCoordinates cleanly.",
      "Supports multi-day OpeningHoursSpecification.",
    ],
    faqs: [
      {
        question: "Should NAP details match my Google Business Profile?",
        answer: "Yes, keeping Name, Address, and Phone (NAP) consistent across your website, schema, and business listings helps avoid confusion.",
      },
    ],
  },
  {
    id: "breadcrumb-schema-generator",
    name: "Breadcrumb Schema Generator",
    slug: "breadcrumb-schema-generator",
    category: "schema-structured-data",
    icon: "ChevronsRight",
    description:
      "Build Schema.org BreadcrumbList JSON-LD with ordered ListItem positions, names, and absolute item URLs.",
    metaTitle: "Breadcrumb Schema Generator – BreadcrumbList JSON-LD | ToolVedika",
    metaDescription:
      "Create valid Schema.org BreadcrumbList JSON-LD structured data with automatic 1-indexed positions.",
    keywords: ["breadcrumb schema generator", "breadcrumblist json-ld", "breadcrumb seo"],
    processingMode: "generator",
    relatedSlugs: ["article-schema-generator", "product-schema-generator", "json-ld-schema-validator"],
    howToUse: [
      "Add each breadcrumb step in order (e.g., Home → Category → Current Page).",
      "Provide the label and absolute URL for each step.",
      "Copy the generated BreadcrumbList JSON-LD.",
    ],
    examples: [
      {
        title: "3-Level Tool Page Breadcrumb",
        summary: "Generates positions 1 (Home), 2 (Technical SEO), and 3 (Robots.txt Generator).",
      },
    ],
    benefits: [
      "Automatically maintains sequential 1, 2, 3... position values.",
      "Supports adding, removing, and reordering steps.",
    ],
    faqs: [
      {
        question: "Does the last breadcrumb item need an item URL?",
        answer: "In Schema.org, the final item can omit `item` if it represents the current page, though providing the canonical URL is also valid and explicit.",
      },
    ],
  },
  {
    id: "person-schema-generator",
    name: "Person Schema Generator",
    slug: "person-schema-generator",
    category: "schema-structured-data",
    icon: "UserRound",
    description:
      "Create Schema.org Person JSON-LD for authors, founders, and speakers with jobTitle, worksFor, image, and sameAs profiles.",
    metaTitle: "Person Schema Generator – Author & Profile JSON-LD | ToolVedika",
    metaDescription:
      "Generate Schema.org Person JSON-LD structured data for author bios, team pages, and personal websites.",
    keywords: ["person schema generator", "author schema", "person json-ld"],
    processingMode: "generator",
    relatedSlugs: ["article-schema-generator", "organization-schema-generator", "json-ld-schema-validator"],
    howToUse: [
      "Enter the person's full name, profile URL, job title, and organization.",
      "Add profile image URL and social/authoritative profile URLs (sameAs).",
      "Copy the JSON-LD or HTML script tag.",
    ],
    examples: [
      {
        title: "Author Bio Page",
        summary: "Outputs Person JSON-LD linking the author to their employer Organization and LinkedIn/GitHub profiles.",
      },
    ],
    benefits: [
      "Supports nested worksFor Organization object.",
      "Clean sameAs profile list management.",
    ],
    faqs: [
      {
        question: "Why use Person schema on author pages?",
        answer: "It helps search engines disambiguate authors and connect articles to verified author profiles.",
      },
    ],
  },
  {
    id: "event-schema-generator",
    name: "Event Schema Generator",
    slug: "event-schema-generator",
    category: "schema-structured-data",
    icon: "CalendarClock",
    description:
      "Generate Event JSON-LD for in-person, online, or hybrid events with startDate, location, organizer, and Offer ticket details.",
    metaTitle: "Event Schema Generator – Online & In-Person JSON-LD | ToolVedika",
    metaDescription:
      "Create Schema.org Event JSON-LD structured data for webinars, conferences, and local events with Place or VirtualLocation.",
    keywords: ["event schema generator", "event json-ld", "virtual event schema"],
    processingMode: "generator",
    relatedSlugs: ["local-business-schema-generator", "organization-schema-generator", "json-ld-schema-validator"],
    howToUse: [
      "Enter event name, start/end ISO date-times, and attendance mode (Offline, Online, or Mixed).",
      "Fill in venue PostalAddress or VirtualLocation URL, plus organizer and optional ticket Offer.",
      "Copy the generated Event JSON-LD.",
    ],
    examples: [
      {
        title: "Live Webinar",
        summary: "Outputs Event with OnlineEventAttendanceMode and VirtualLocation URL.",
      },
    ],
    benefits: [
      "Supports Offline, Online, and Mixed attendance modes cleanly.",
      "Includes eventStatus (EventScheduled, EventPostponed, EventCancelled).",
    ],
    faqs: [
      {
        question: "What date format does Event schema require?",
        answer: "Use ISO 8601 format with timezone offset, such as `2026-06-15T10:00:00+05:30`.",
      },
    ],
  },
  {
    id: "recipe-schema-generator",
    name: "Recipe Schema Generator",
    slug: "recipe-schema-generator",
    category: "schema-structured-data",
    icon: "ChefHat",
    description:
      "Build Schema.org Recipe JSON-LD with ingredients, HowToStep instructions, ISO 8601 prep/cook times, yield, and nutrition.",
    metaTitle: "Recipe Schema Generator – Food Blog JSON-LD | ToolVedika",
    metaDescription:
      "Generate Schema.org Recipe JSON-LD structured data with ingredients, step-by-step instructions, prep/cook times, and calories.",
    keywords: ["recipe schema generator", "recipe json-ld", "howtostep recipe"],
    processingMode: "generator",
    relatedSlugs: ["video-schema-generator", "article-schema-generator", "json-ld-schema-validator"],
    howToUse: [
      "Enter recipe name, author, image URL, prep/cook minutes, and servings.",
      "List ingredients (one per line) and step-by-step instructions.",
      "Copy the generated Recipe JSON-LD.",
    ],
    examples: [
      {
        title: "30-Minute Pasta Recipe",
        summary: "Converts minutes into ISO 8601 durations (`PT10M`, `PT20M`) and outputs HowToStep objects.",
      },
    ],
    benefits: [
      "Automatically formats minutes into ISO 8601 `PT...M` durations.",
      "Structures instructions as valid `HowToStep` arrays.",
    ],
    faqs: [
      {
        question: "How should prepTime and cookTime be formatted?",
        answer: "Schema.org expects ISO 8601 durations like `PT15M` (15 minutes) or `PT1H30M` (1 hour 30 minutes). This generator converts minutes automatically.",
      },
    ],
  },
  {
    id: "video-schema-generator",
    name: "Video Schema Generator",
    slug: "video-schema-generator",
    category: "schema-structured-data",
    icon: "Video",
    description:
      "Generate Schema.org VideoObject JSON-LD with thumbnailUrl, uploadDate, ISO 8601 duration, contentUrl, and embedUrl.",
    metaTitle: "Video Schema Generator – VideoObject JSON-LD | ToolVedika",
    metaDescription:
      "Create Schema.org VideoObject JSON-LD structured data with thumbnail, upload date, ISO duration, and embed URLs.",
    keywords: ["video schema generator", "videoobject json-ld", "video seo"],
    processingMode: "generator",
    relatedSlugs: ["article-schema-generator", "recipe-schema-generator", "json-ld-schema-validator"],
    howToUse: [
      "Enter video name, description, thumbnail URL, and upload date.",
      "Specify duration (minutes/seconds) and contentUrl or embedUrl.",
      "Copy the generated VideoObject JSON-LD.",
    ],
    examples: [
      {
        title: "Embedded Tutorial Video",
        summary: "Outputs VideoObject with `PT4M35S` duration and valid thumbnailUrl.",
      },
    ],
    benefits: [
      "Converts minutes and seconds into ISO 8601 `PT...` duration strings.",
      "Validates required thumbnailUrl and uploadDate fields.",
    ],
    faqs: [
      {
        question: "Should I provide contentUrl or embedUrl?",
        answer: "Providing at least one (and ideally both if available) helps search engines locate and index the video.",
      },
    ],
  },
  {
    id: "webapplication-schema-generator",
    name: "WebApplication Schema Generator",
    slug: "webapplication-schema-generator",
    category: "schema-structured-data",
    icon: "AppWindow",
    description:
      "Generate Schema.org WebApplication or SoftwareApplication JSON-LD with applicationCategory, operatingSystem, and Offer pricing.",
    metaTitle: "WebApplication Schema Generator – App JSON-LD | ToolVedika",
    metaDescription:
      "Create Schema.org WebApplication JSON-LD structured data for online tools, SaaS apps, and browser utilities.",
    keywords: ["webapplication schema", "softwareapplication json-ld", "saas schema"],
    processingMode: "generator",
    relatedSlugs: ["organization-schema-generator", "faq-schema-generator", "json-ld-schema-validator"],
    howToUse: [
      "Enter application name, URL, description, applicationCategory, and operatingSystem.",
      "Set Offer price (0 for free web apps) and currency.",
      "Copy the generated WebApplication JSON-LD.",
    ],
    examples: [
      {
        title: "Free Online Tool Page",
        summary: "Outputs WebApplication with `applicationCategory: 'UtilitiesApplication'` and `price: '0'`.",
      },
    ],
    benefits: [
      "Tailored for browser-based tools and SaaS landing pages.",
      "Includes common Schema.org applicationCategory presets.",
    ],
    faqs: [
      {
        question: "How do I mark a free web app in Offer?",
        answer: "Set `price` to `\"0\"` and `priceCurrency` to `" + "USD" + "` (or your local currency).",
      },
    ],
  },
  {
    id: "json-ld-schema-validator",
    name: "JSON-LD Schema Validator",
    slug: "json-ld-schema-validator",
    category: "schema-structured-data",
    icon: "FileJson",
    description:
      "Validate raw JSON-LD or extract and validate <script type=\"application/ld+json\"> blocks from pasted HTML for syntax and Schema.org properties.",
    metaTitle: "JSON-LD Schema Validator – Syntax & Property Checker | ToolVedika",
    metaDescription:
      "Validate JSON-LD structured data syntax, @context, @type, and required/recommended fields for common Schema.org types.",
    keywords: ["json-ld validator", "schema validator", "structured data checker"],
    popular: true,
    processingMode: "validator",
    relatedSlugs: ["faq-schema-generator", "article-schema-generator", "html-seo-audit"],
    howToUse: [
      "Paste raw JSON-LD or full HTML containing <script type=\"application/ld+json\"> blocks.",
      "Click Validate JSON-LD to check JSON syntax, @context, @type, and type-specific required/recommended fields.",
      "Inspect formatted JSON and fix any reported errors or missing fields.",
    ],
    examples: [
      {
        title: "Debug Broken JSON-LD in HTML",
        summary: "Extracts 2 script blocks from HTML, spots a trailing comma syntax error, and flags missing `image` on Article.",
      },
    ],
    benefits: [
      "Supports both raw JSON-LD and full HTML extraction.",
      "Distinguishes Schema.org validity from Google rich-result eligibility.",
    ],
    faqs: [
      {
        question: "Does passing this validator guarantee Google rich results?",
        answer: "No. This tool checks JSON syntax, @context/@type, and common Schema.org fields locally. Google rich results also depend on Google's specific guidelines and eligibility.",
      },
    ],
  },
];
