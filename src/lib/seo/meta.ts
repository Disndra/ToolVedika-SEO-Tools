import { escapeHtml, estimatePixelWidth, isValidHttpUrl, parseHtmlDocument } from "./escape";

export interface MetaTagInput {
  title: string;
  description: string;
  canonicalUrl: string;
  author: string;
  language: string;
  robotsIndex: "index" | "noindex";
  robotsFollow: "follow" | "nofollow";
  ogEnabled: boolean;
  ogType: string;
  ogSiteName: string;
  ogImage: string;
  twitterEnabled: boolean;
  twitterCard: "summary" | "summary_large_image";
  twitterSite: string;
}

export function generateMetaTagsHtml(input: MetaTagInput): string {
  const lines: string[] = [
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
  ];

  const title = input.title.trim();
  const description = input.description.trim();
  const canonical = input.canonicalUrl.trim();
  const author = input.author.trim();
  const lang = input.language.trim();

  if (title) {
    lines.push(`<title>${escapeHtml(title)}</title>`);
  }
  if (description) {
    lines.push(`<meta name="description" content="${escapeHtml(description)}" />`);
  }
  if (author) {
    lines.push(`<meta name="author" content="${escapeHtml(author)}" />`);
  }
  if (lang) {
    lines.push(`<meta http-equiv="content-language" content="${escapeHtml(lang)}" />`);
  }
  lines.push(`<meta name="robots" content="${input.robotsIndex}, ${input.robotsFollow}" />`);

  if (canonical) {
    lines.push(`<link rel="canonical" href="${escapeHtml(canonical)}" />`);
  }

  if (input.ogEnabled) {
    if (input.ogType) lines.push(`<meta property="og:type" content="${escapeHtml(input.ogType)}" />`);
    if (title) lines.push(`<meta property="og:title" content="${escapeHtml(title)}" />`);
    if (description) {
      lines.push(`<meta property="og:description" content="${escapeHtml(description)}" />`);
    }
    if (canonical) lines.push(`<meta property="og:url" content="${escapeHtml(canonical)}" />`);
    if (input.ogSiteName.trim()) {
      lines.push(`<meta property="og:site_name" content="${escapeHtml(input.ogSiteName.trim())}" />`);
    }
    if (input.ogImage.trim()) {
      lines.push(`<meta property="og:image" content="${escapeHtml(input.ogImage.trim())}" />`);
    }
  }

  if (input.twitterEnabled) {
    lines.push(`<meta name="twitter:card" content="${escapeHtml(input.twitterCard)}" />`);
    if (input.twitterSite.trim()) {
      const handle = input.twitterSite.trim().startsWith("@")
        ? input.twitterSite.trim()
        : `@${input.twitterSite.trim()}`;
      lines.push(`<meta name="twitter:site" content="${escapeHtml(handle)}" />`);
    }
    if (title) lines.push(`<meta name="twitter:title" content="${escapeHtml(title)}" />`);
    if (description) {
      lines.push(`<meta name="twitter:description" content="${escapeHtml(description)}" />`);
    }
    if (input.ogImage.trim()) {
      lines.push(`<meta name="twitter:image" content="${escapeHtml(input.ogImage.trim())}" />`);
    }
  }

  return lines.join("\n");
}

export interface AnalyzedMetaResult {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  viewport: string;
  charset: string;
  language: string;
  ogTags: Array<{ property: string; content: string }>;
  twitterTags: Array<{ name: string; content: string }>;
  otherMeta: Array<{ name: string; content: string }>;
  warnings: string[];
}

export function analyzeHtmlMetaTags(html: string): AnalyzedMetaResult {
  const doc = parseHtmlDocument(html);
  const ogTags: Array<{ property: string; content: string }> = [];
  const twitterTags: Array<{ name: string; content: string }> = [];
  const otherMeta: Array<{ name: string; content: string }> = [];
  const warnings: string[] = [];

  let title = "";
  let description = "";
  let canonical = "";
  let robots = "";
  let viewport = "";
  let charset = "";
  let language = "";

  if (doc) {
    title = doc.querySelector("title")?.textContent?.trim() || "";
    language = doc.documentElement.getAttribute("lang")?.trim() || "";
    canonical =
      doc.querySelector('link[rel="canonical"]')?.getAttribute("href")?.trim() || "";

    const metas = Array.from(doc.querySelectorAll("meta"));
    let descCount = 0;

    for (const meta of metas) {
      const cs = meta.getAttribute("charset");
      if (cs) {
        charset = cs.trim();
        continue;
      }
      const name = (meta.getAttribute("name") || "").trim();
      const property = (meta.getAttribute("property") || "").trim();
      const content = (meta.getAttribute("content") || "").trim();

      if (name.toLowerCase() === "description") {
        descCount++;
        if (!description) description = content;
      } else if (name.toLowerCase() === "robots") {
        robots = content;
      } else if (name.toLowerCase() === "viewport") {
        viewport = content;
      } else if (property.toLowerCase().startsWith("og:")) {
        ogTags.push({ property, content });
      } else if (name.toLowerCase().startsWith("twitter:") || property.toLowerCase().startsWith("twitter:")) {
        twitterTags.push({ name: name || property, content });
      } else if (name || property) {
        otherMeta.push({ name: name || property, content });
      }
    }

    if (descCount > 1) warnings.push(`Found ${descCount} meta description tags; keep only one.`);
    if (doc.querySelectorAll("title").length > 1) warnings.push("Multiple <title> tags detected.");
    if (doc.querySelectorAll('link[rel="canonical"]').length > 1) {
      warnings.push("Multiple canonical link tags detected.");
    }
  } else {
    // Regex fallback for Node test environment
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    title = titleMatch ? titleMatch[1].trim() : "";
    const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i)
      || html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i);
    description = descMatch ? descMatch[1].trim() : "";
    const canMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["'][^>]*>/i);
    canonical = canMatch ? canMatch[1].trim() : "";
    const robMatch = html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["'][^>]*>/i);
    robots = robMatch ? robMatch[1].trim() : "";
    const vpMatch = html.match(/<meta[^>]*name=["']viewport["'][^>]*content=["']([^"']*)["'][^>]*>/i);
    viewport = vpMatch ? vpMatch[1].trim() : "";
  }

  if (!title) warnings.push("Missing <title> tag.");
  else if (title.length > 65) warnings.push(`Title is ${title.length} characters (may truncate in SERPs).`);
  if (!description) warnings.push("Missing meta description.");
  else if (description.length > 160) {
    warnings.push(`Meta description is ${description.length} characters (may truncate in SERPs).`);
  }
  if (!canonical) warnings.push("Missing canonical link tag.");
  else if (!isValidHttpUrl(canonical)) warnings.push("Canonical URL is not an absolute http(s) URL.");
  if (!viewport) warnings.push("Missing viewport meta tag (affects mobile rendering).");
  if (robots.toLowerCase().includes("noindex")) {
    warnings.push("Page contains 'noindex' in robots meta tag.");
  }

  return {
    title,
    description,
    canonical,
    robots,
    viewport,
    charset,
    language,
    ogTags,
    twitterTags,
    otherMeta,
    warnings,
  };
}

export function generateTitleVariations(params: {
  keyword: string;
  modifier: string;
  brand: string;
  separator: "|" | "-" | ":";
  tone: "informational" | "commercial" | "guide";
}): Array<{ title: string; chars: number; pixels: number }> {
  const kw = params.keyword.trim() || "Your Topic";
  const mod = params.modifier.trim();
  const brand = params.brand.trim();
  const sep = ` ${params.separator} `;
  const brandSuffix = brand ? `${sep}${brand}` : "";

  const raw: string[] = [];
  if (params.tone === "guide") {
    raw.push(`${kw}: Complete Guide${mod ? ` (${mod})` : ""}${brandSuffix}`);
    raw.push(`How to Use ${kw}${mod ? ` for ${mod}` : ""}${brandSuffix}`);
    raw.push(`${kw} Explained: Step-by-Step${brandSuffix}`);
    raw.push(`${mod ? `${mod} ` : ""}${kw} Best Practices${brandSuffix}`);
  } else if (params.tone === "commercial") {
    raw.push(`${mod ? `${mod} ` : ""}${kw} – Compare Features & Options${brandSuffix}`);
    raw.push(`${kw}${mod ? ` (${mod})` : ""} – Fast & Reliable${brandSuffix}`);
    raw.push(`Explore ${kw}${mod ? ` for ${mod}` : ""}${brandSuffix}`);
    raw.push(`${kw} Solutions${mod ? ` – ${mod}` : ""}${brandSuffix}`);
  } else {
    raw.push(`${kw}${mod ? ` – ${mod}` : ""}${brandSuffix}`);
    raw.push(`${mod ? `${mod} ` : ""}${kw} Overview & Key Facts${brandSuffix}`);
    raw.push(`What Is ${kw}?${mod ? ` ${mod}` : ""}${brandSuffix}`);
    raw.push(`${kw}: Everything You Need to Know${brandSuffix}`);
  }

  return raw.map((t) => ({
    title: t,
    chars: t.length,
    pixels: estimatePixelWidth(t, 20),
  }));
}

export function generateDescriptionVariations(params: {
  topic: string;
  keyword: string;
  benefit: string;
  cta: string;
  pageType: "article" | "tool" | "product" | "service";
}): Array<{ description: string; chars: number; pixels: number }> {
  const topic = params.topic.trim() || "this topic";
  const kw = params.keyword.trim() || topic;
  const benefit = params.benefit.trim() || "clear, actionable insights";
  const cta = params.cta.trim() || "Explore now";

  const templates: string[] =
    params.pageType === "tool"
      ? [
          `Use our free ${kw} to get ${benefit} directly in your browser. Fast, private, and no registration required. ${cta}.`,
          `Simplify ${topic} with this browser-based ${kw}. Built for speed and accuracy with ${benefit}. ${cta}.`,
          `Need a reliable ${kw}? Get ${benefit} in seconds—no sign-up or installation needed. ${cta}.`,
        ]
      : params.pageType === "product"
      ? [
          `Discover ${topic} designed for ${benefit}. Compare specifications, options, and details for ${kw}. ${cta}.`,
          `Shop ${topic} featuring ${benefit}. Built for everyday reliability and value. ${cta}.`,
          `Looking for ${kw}? Explore ${topic} with ${benefit} and clear specifications. ${cta}.`,
        ]
      : params.pageType === "service"
      ? [
          `Professional ${topic} focused on ${benefit}. Learn how our ${kw} approach delivers measurable results. ${cta}.`,
          `Get dependable ${kw} support with ${benefit}. Clear process, transparent scope, and dedicated guidance. ${cta}.`,
          `Explore tailored ${topic} solutions for ${benefit}. ${cta} to get started.`,
        ]
      : [
          `Learn how ${topic} works with ${benefit}. A practical ${kw} guide with clear examples and steps. ${cta}.`,
          `Understand ${kw} from the ground up: ${topic} explained with ${benefit} and real-world tips. ${cta}.`,
          `Explore ${topic} and master ${kw} with ${benefit}. Updated, easy-to-follow guidance. ${cta}.`,
        ];

  return templates.map((d) => ({
    description: d,
    chars: d.length,
    pixels: estimatePixelWidth(d, 14),
  }));
}

export function checkMetaLength(
  text: string,
  kind: "title" | "description"
): {
  chars: number;
  words: number;
  pixels: number;
  status: "empty" | "short" | "optimal" | "long";
  note: string;
} {
  const trimmed = text.trim();
  const chars = trimmed.length;
  const words = trimmed ? trimmed.split(/\s+/).length : 0;

  if (kind === "title") {
    const pixels = estimatePixelWidth(trimmed, 20);
    if (chars === 0) return { chars, words, pixels, status: "empty", note: "Empty title" };
    if (chars < 30) return { chars, words, pixels, status: "short", note: "Short (under 30 chars)" };
    if (pixels <= 580 && chars <= 60) {
      return { chars, words, pixels, status: "optimal", note: "Fits well in desktop & mobile SERPs" };
    }
    return { chars, words, pixels, status: "long", note: "May truncate (~580px / 60 chars limit)" };
  }

  const pixels = estimatePixelWidth(trimmed, 14);
  if (chars === 0) return { chars, words, pixels, status: "empty", note: "Empty description" };
  if (chars < 70) return { chars, words, pixels, status: "short", note: "Short (under 70 chars)" };
  if (pixels <= 920 && chars <= 160) {
    return { chars, words, pixels, status: "optimal", note: "Fits well in desktop SERPs" };
  }
  return { chars, words, pixels, status: "long", note: "May truncate (~920px / 160 chars limit)" };
}

export function generateOpenGraphHtml(params: {
  type: string;
  title: string;
  description: string;
  url: string;
  siteName: string;
  image: string;
  imageAlt: string;
  locale: string;
}): string {
  const lines: string[] = [];
  if (params.type.trim()) lines.push(`<meta property="og:type" content="${escapeHtml(params.type.trim())}" />`);
  if (params.title.trim()) lines.push(`<meta property="og:title" content="${escapeHtml(params.title.trim())}" />`);
  if (params.description.trim()) {
    lines.push(`<meta property="og:description" content="${escapeHtml(params.description.trim())}" />`);
  }
  if (params.url.trim()) lines.push(`<meta property="og:url" content="${escapeHtml(params.url.trim())}" />`);
  if (params.siteName.trim()) {
    lines.push(`<meta property="og:site_name" content="${escapeHtml(params.siteName.trim())}" />`);
  }
  if (params.image.trim()) lines.push(`<meta property="og:image" content="${escapeHtml(params.image.trim())}" />`);
  if (params.imageAlt.trim()) {
    lines.push(`<meta property="og:image:alt" content="${escapeHtml(params.imageAlt.trim())}" />`);
  }
  if (params.locale.trim()) lines.push(`<meta property="og:locale" content="${escapeHtml(params.locale.trim())}" />`);
  return lines.join("\n");
}

export function generateTwitterCardHtml(params: {
  card: "summary" | "summary_large_image";
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  site: string;
  creator: string;
}): string {
  const lines: string[] = [`<meta name="twitter:card" content="${escapeHtml(params.card)}" />`];
  const normalizeHandle = (h: string) => {
    const t = h.trim();
    if (!t) return "";
    return t.startsWith("@") ? t : `@${t}`;
  };
  if (params.site.trim()) {
    lines.push(`<meta name="twitter:site" content="${escapeHtml(normalizeHandle(params.site))}" />`);
  }
  if (params.creator.trim()) {
    lines.push(`<meta name="twitter:creator" content="${escapeHtml(normalizeHandle(params.creator))}" />`);
  }
  if (params.title.trim()) lines.push(`<meta name="twitter:title" content="${escapeHtml(params.title.trim())}" />`);
  if (params.description.trim()) {
    lines.push(`<meta name="twitter:description" content="${escapeHtml(params.description.trim())}" />`);
  }
  if (params.image.trim()) lines.push(`<meta name="twitter:image" content="${escapeHtml(params.image.trim())}" />`);
  if (params.imageAlt.trim()) {
    lines.push(`<meta name="twitter:image:alt" content="${escapeHtml(params.imageAlt.trim())}" />`);
  }
  return lines.join("\n");
}

export function generateCanonicalOutput(params: {
  url: string;
  stripQuery: boolean;
  forceTrailingSlash: boolean;
  lowercasePath: boolean;
}): { htmlTag: string; httpHeader: string; normalizedUrl: string; error?: string } {
  const raw = params.url.trim();
  if (!isValidHttpUrl(raw)) {
    return {
      htmlTag: "",
      httpHeader: "",
      normalizedUrl: "",
      error: "Please enter a valid absolute URL starting with https:// or http://.",
    };
  }
  const parsed = new URL(raw);
  if (params.stripQuery) {
    parsed.search = "";
  }
  if (params.lowercasePath) {
    parsed.pathname = parsed.pathname.toLowerCase();
  }
  if (params.forceTrailingSlash && !parsed.pathname.endsWith("/")) {
    parsed.pathname = `${parsed.pathname}/`;
  }
  const normalizedUrl = parsed.toString();
  return {
    normalizedUrl,
    htmlTag: `<link rel="canonical" href="${escapeHtml(normalizedUrl)}" />`,
    httpHeader: `Link: <${normalizedUrl}>; rel="canonical"`,
  };
}

export function generateMetaRobotsOutput(params: {
  botName: string;
  index: "index" | "noindex";
  follow: "follow" | "nofollow";
  noarchive: boolean;
  nosnippet: boolean;
  noimageindex: boolean;
  maxSnippet: string;
  maxImagePreview: "" | "none" | "standard" | "large";
}): { htmlTag: string; httpHeader: string } {
  const directives: string[] = [params.index, params.follow];
  if (params.noarchive) directives.push("noarchive");
  if (params.nosnippet) directives.push("nosnippet");
  if (params.noimageindex) directives.push("noimageindex");
  if (params.maxSnippet.trim() !== "" && !params.nosnippet) {
    directives.push(`max-snippet:${params.maxSnippet.trim()}`);
  }
  if (params.maxImagePreview) {
    directives.push(`max-image-preview:${params.maxImagePreview}`);
  }
  const content = directives.join(", ");
  const name = params.botName.trim() || "robots";
  return {
    htmlTag: `<meta name="${escapeHtml(name)}" content="${escapeHtml(content)}" />`,
    httpHeader: `X-Robots-Tag: ${content}`,
  };
}
