import { parseHtmlDocument } from "./escape";
import { analyzeHtmlMetaTags } from "./meta";
import { analyzeHeadingStructure } from "./keywords";
import { extractLinksFromHtml } from "./technical";

export function buildSearchOperatorQuery(params: {
  keywords: string;
  exactPhrase: string;
  excludeWords: string;
  site: string;
  inurl: string;
  intitle: string;
  filetype: string;
}): string {
  const parts: string[] = [];
  if (params.keywords.trim()) parts.push(params.keywords.trim());
  if (params.exactPhrase.trim()) parts.push(`"${params.exactPhrase.trim()}"`);
  if (params.excludeWords.trim()) {
    params.excludeWords
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => parts.push(`-${w.replace(/^-+/, "")}`));
  }
  if (params.site.trim()) {
    const cleanSite = params.site.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
    parts.push(`site:${cleanSite}`);
  }
  if (params.inurl.trim()) parts.push(`inurl:${params.inurl.trim()}`);
  if (params.intitle.trim()) {
    const val = params.intitle.trim();
    parts.push(val.includes(" ") ? `allintitle:${val}` : `intitle:${val}`);
  }
  if (params.filetype.trim()) {
    parts.push(`filetype:${params.filetype.trim().replace(/^\./, "")}`);
  }
  return parts.join(" ");
}

export function buildUtmUrl(params: {
  baseUrl: string;
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
  lowercase: boolean;
}): { url: string; error?: string } {
  const raw = params.baseUrl.trim();
  if (!raw) return { url: "", error: "Enter a destination URL." };
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return { url: "", error: "URL must start with http:// or https://." };
    }
    const norm = (v: string) => (params.lowercase ? v.trim().toLowerCase() : v.trim());
    const pairs: Array<[string, string]> = [
      ["utm_source", norm(params.source)],
      ["utm_medium", norm(params.medium)],
      ["utm_campaign", norm(params.campaign)],
      ["utm_term", norm(params.term)],
      ["utm_content", norm(params.content)],
    ];
    for (const [k, v] of pairs) {
      if (v) parsed.searchParams.set(k, v);
      else parsed.searchParams.delete(k);
    }
    return { url: parsed.toString() };
  } catch {
    return { url: "", error: "Invalid destination URL format." };
  }
}

export function parseUtmUrl(rawUrl: string): {
  valid: boolean;
  baseUrl: string;
  utm: Record<string, string>;
  otherParams: Array<{ key: string; value: string }>;
  warnings: string[];
} {
  try {
    const parsed = new URL(rawUrl.trim());
    const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id"];
    const utm: Record<string, string> = {};
    const otherParams: Array<{ key: string; value: string }> = [];

    for (const [k, v] of parsed.searchParams.entries()) {
      if (utmKeys.includes(k)) utm[k] = v;
      else otherParams.push({ key: k, value: v });
    }

    const warnings: string[] = [];
    if (!utm.utm_source) warnings.push("Missing utm_source.");
    if (!utm.utm_medium) warnings.push("Missing utm_medium.");
    if (!utm.utm_campaign) warnings.push("Missing utm_campaign.");
    if (Object.values(utm).some((v) => /[A-Z]/.test(v))) {
      warnings.push("Uppercase letters detected in UTM values; lowercase is recommended for GA4 consistency.");
    }

    const cleanBase = `${parsed.origin}${parsed.pathname}`;
    return { valid: true, baseUrl: cleanBase, utm, otherParams, warnings };
  } catch {
    return {
      valid: false,
      baseUrl: "",
      utm: {},
      otherParams: [],
      warnings: ["Invalid URL format."],
    };
  }
}

export interface ImageAltEntry {
  src: string;
  alt: string | null;
  status: "descriptive" | "decorative" | "missing" | "generic";
}

export function analyzeImageAltText(html: string): {
  images: ImageAltEntry[];
  missingCount: number;
  decorativeCount: number;
  genericCount: number;
} {
  const images: ImageAltEntry[] = [];
  const doc = parseHtmlDocument(html);

  const classify = (src: string, alt: string | null) => {
    let status: ImageAltEntry["status"] = "descriptive";
    if (alt === null) status = "missing";
    else if (alt.trim() === "") status = "decorative";
    else if (/^(image|photo|img|picture|banner|dsc_?\d+|img_?\d+|\S+\.(jpg|jpeg|png|webp|gif))$/i.test(alt.trim())) {
      status = "generic";
    }
    images.push({ src: src || "(no src)", alt, status });
  };

  if (doc) {
    doc.querySelectorAll("img").forEach((img) => {
      classify(img.getAttribute("src") || "", img.getAttribute("alt"));
    });
  } else {
    const regex = /<img\b([^>]*)>/gi;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(html)) !== null) {
      const attrs = m[1];
      const srcM = attrs.match(/src=["']([^"']*)["']/i);
      const altM = attrs.match(/alt=["']([^"']*)["']/i);
      classify(srcM?.[1] || "", altM ? altM[1] : null);
    }
  }

  return {
    images,
    missingCount: images.filter((i) => i.status === "missing").length,
    decorativeCount: images.filter((i) => i.status === "decorative").length,
    genericCount: images.filter((i) => i.status === "generic").length,
  };
}

const GENERIC_ANCHORS = new Set([
  "click here", "read more", "learn more", "more", "here", "link", "this", "continue", "details",
]);

export function analyzeAnchorText(html: string, baseUrl = "https://example.com") {
  const links = extractLinksFromHtml(html, baseUrl);
  const grouped = new Map<string, { text: string; count: number; isGeneric: boolean; isEmpty: boolean }>();

  for (const link of links) {
    const text = link.text.trim();
    const key = text.toLowerCase();
    const existing = grouped.get(key);
    if (existing) {
      existing.count++;
    } else {
      grouped.set(key, {
        text: text || "(empty anchor)",
        count: 1,
        isGeneric: GENERIC_ANCHORS.has(key),
        isEmpty: text.length === 0,
      });
    }
  }

  const summary = Array.from(grouped.values()).sort((a, b) => b.count - a.count);
  return {
    totalLinks: links.length,
    emptyAnchors: links.filter((l) => !l.text.trim()).length,
    genericAnchors: links.filter((l) => GENERIC_ANCHORS.has(l.text.trim().toLowerCase())).length,
    summary,
  };
}

export interface AuditCheckItem {
  id: string;
  label: string;
  status: "passed" | "warning" | "issue";
  detail: string;
  recommendation?: string;
  weight: number;
}

export interface HtmlSeoAuditResult {
  heuristicScore: number;
  maxScore: number;
  passed: AuditCheckItem[];
  warnings: AuditCheckItem[];
  issues: AuditCheckItem[];
  recommendations: string[];
}

export function runHtmlSeoAudit(html: string, baseUrl = "https://example.com"): HtmlSeoAuditResult {
  const meta = analyzeHtmlMetaTags(html);
  const headings = analyzeHeadingStructure(html);
  const images = analyzeImageAltText(html);
  const links = extractLinksFromHtml(html, baseUrl);
  const doc = parseHtmlDocument(html);

  const checks: AuditCheckItem[] = [];

  // 1. Title
  if (!meta.title) {
    checks.push({ id: "title", label: "Title Tag", status: "issue", detail: "Missing <title> tag.", recommendation: "Add a unique, descriptive <title> tag (30–60 characters).", weight: 10 });
  } else if (meta.title.length < 20 || meta.title.length > 65) {
    checks.push({ id: "title", label: "Title Tag", status: "warning", detail: `Title length is ${meta.title.length} chars.`, recommendation: "Aim for roughly 30–60 characters to reduce SERP truncation.", weight: 10 });
  } else {
    checks.push({ id: "title", label: "Title Tag", status: "passed", detail: `Present (${meta.title.length} chars).`, weight: 10 });
  }

  // 2. Meta Description
  if (!meta.description) {
    checks.push({ id: "description", label: "Meta Description", status: "warning", detail: "Missing meta description.", recommendation: "Add a concise 120–155 character meta description.", weight: 8 });
  } else if (meta.description.length > 165) {
    checks.push({ id: "description", label: "Meta Description", status: "warning", detail: `Meta description is ${meta.description.length} chars.`, recommendation: "Shorten below ~160 characters.", weight: 8 });
  } else {
    checks.push({ id: "description", label: "Meta Description", status: "passed", detail: `Present (${meta.description.length} chars).`, weight: 8 });
  }

  // 3. Canonical
  if (!meta.canonical) {
    checks.push({ id: "canonical", label: "Canonical Tag", status: "warning", detail: "Missing rel=\"canonical\" link.", recommendation: "Add a self-referencing absolute canonical URL.", weight: 8 });
  } else {
    checks.push({ id: "canonical", label: "Canonical Tag", status: "passed", detail: meta.canonical, weight: 8 });
  }

  // 4. Robots
  if (meta.robots.toLowerCase().includes("noindex")) {
    checks.push({ id: "robots", label: "Robots Directives", status: "warning", detail: `Robots directive is "${meta.robots}".`, recommendation: "Verify 'noindex' is intentional for this page.", weight: 6 });
  } else {
    checks.push({ id: "robots", label: "Robots Directives", status: "passed", detail: meta.robots || "Indexable (no restrictive meta robots).", weight: 6 });
  }

  // 5. H1
  if (headings.counts[1] === 0) {
    checks.push({ id: "h1", label: "H1 Heading", status: "issue", detail: "No <h1> element found.", recommendation: "Include one descriptive <h1> heading for the main topic.", weight: 8 });
  } else if (headings.counts[1] > 1) {
    checks.push({ id: "h1", label: "H1 Heading", status: "warning", detail: `${headings.counts[1]} <h1> elements found.`, recommendation: "Prefer a single primary <h1> for clear document structure.", weight: 8 });
  } else {
    checks.push({ id: "h1", label: "H1 Heading", status: "passed", detail: "Single <h1> present.", weight: 8 });
  }

  // 6. Heading hierarchy
  const skipWarnings = headings.warnings.filter((w) => w.includes("Skipped"));
  if (skipWarnings.length > 0) {
    checks.push({ id: "heading-hierarchy", label: "Heading Hierarchy", status: "warning", detail: skipWarnings[0], recommendation: "Keep H1 → H2 → H3 sequential without skipping levels.", weight: 6 });
  } else {
    checks.push({ id: "heading-hierarchy", label: "Heading Hierarchy", status: "passed", detail: `${headings.headings.length} heading(s) in order.`, weight: 6 });
  }

  // 7. Image Alt Attributes
  if (images.missingCount > 0) {
    checks.push({ id: "img-alt", label: "Image Alt Attributes", status: "issue", detail: `${images.missingCount} image(s) missing alt attribute.`, recommendation: "Add descriptive alt text to content images and alt=\"\" to decorative ones.", weight: 8 });
  } else {
    checks.push({ id: "img-alt", label: "Image Alt Attributes", status: "passed", detail: `All ${images.images.length} image(s) have alt attributes.`, weight: 8 });
  }

  // 8. Internal & External Links
  const internalCount = links.filter((l) => l.isInternal).length;
  const externalCount = links.filter((l) => !l.isInternal && l.isHttp).length;
  checks.push({
    id: "links",
    label: "Internal & External Links",
    status: links.length > 0 ? "passed" : "warning",
    detail: `${internalCount} internal, ${externalCount} external link(s).`,
    recommendation: links.length === 0 ? "Add relevant internal links to aid navigation." : undefined,
    weight: 6,
  });

  // 9. Open Graph
  if (meta.ogTags.length >= 3) {
    checks.push({ id: "og", label: "Open Graph Tags", status: "passed", detail: `${meta.ogTags.length} og:* tag(s) found.`, weight: 6 });
  } else {
    checks.push({ id: "og", label: "Open Graph Tags", status: "warning", detail: `Only ${meta.ogTags.length} og:* tag(s) found.`, recommendation: "Add og:title, og:description, og:image, and og:url.", weight: 6 });
  }

  // 10. Twitter Card
  if (meta.twitterTags.length > 0) {
    checks.push({ id: "twitter", label: "Twitter Card Tags", status: "passed", detail: `${meta.twitterTags.length} twitter:* tag(s) found.`, weight: 4 });
  } else {
    checks.push({ id: "twitter", label: "Twitter Card Tags", status: "warning", detail: "No twitter:* tags found.", recommendation: "Add twitter:card for richer X/Twitter link previews.", weight: 4 });
  }

  // 11. Structured Data (JSON-LD)
  const jsonLdCount = (html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>/gi) || []).length;
  if (jsonLdCount > 0) {
    checks.push({ id: "json-ld", label: "Structured Data (JSON-LD)", status: "passed", detail: `${jsonLdCount} JSON-LD block(s) detected.`, weight: 6 });
  } else {
    checks.push({ id: "json-ld", label: "Structured Data (JSON-LD)", status: "warning", detail: "No JSON-LD structured data detected.", recommendation: "Add relevant Schema.org JSON-LD where appropriate.", weight: 6 });
  }

  // 12. Language attribute
  if (meta.language || /<html[^>]*lang=["'][^"']+["']/i.test(html)) {
    checks.push({ id: "lang", label: "HTML lang Attribute", status: "passed", detail: `Language "${meta.language || "declared"}".`, weight: 6 });
  } else {
    checks.push({ id: "lang", label: "HTML lang Attribute", status: "issue", detail: "Missing lang attribute on <html>.", recommendation: 'Add lang="en" (or appropriate BCP 47 code) to <html>.', weight: 6 });
  }

  // 13. Viewport
  if (meta.viewport) {
    checks.push({ id: "viewport", label: "Viewport Meta Tag", status: "passed", detail: meta.viewport, weight: 6 });
  } else {
    checks.push({ id: "viewport", label: "Viewport Meta Tag", status: "issue", detail: "Missing viewport meta tag.", recommendation: 'Add <meta name="viewport" content="width=device-width, initial-scale=1.0" />.', weight: 6 });
  }

  // 14. Duplicate IDs
  let dupIds = 0;
  if (doc) {
    const seen = new Set<string>();
    doc.querySelectorAll("[id]").forEach((el) => {
      const id = el.getAttribute("id") || "";
      if (id && seen.has(id)) dupIds++;
      if (id) seen.add(id);
    });
  }
  if (dupIds > 0) {
    checks.push({ id: "dup-ids", label: "Duplicate HTML IDs", status: "warning", detail: `${dupIds} duplicate id attribute(s) found.`, recommendation: "Ensure every id attribute in HTML is unique.", weight: 6 });
  } else {
    checks.push({ id: "dup-ids", label: "Duplicate HTML IDs", status: "passed", detail: "No duplicate IDs detected.", weight: 6 });
  }

  // 15. Basic Accessibility (landmark <main> / skip link / empty buttons)
  const hasMain = /<main\b/i.test(html);
  if (hasMain) {
    checks.push({ id: "a11y-main", label: "Semantic <main> Landmark", status: "passed", detail: "<main> landmark present.", weight: 6 });
  } else {
    checks.push({ id: "a11y-main", label: "Semantic <main> Landmark", status: "warning", detail: "No <main> landmark element found.", recommendation: "Wrap primary page content in a <main> element.", weight: 6 });
  }

  const maxScore = checks.reduce((sum, c) => sum + c.weight, 0);
  const earned = checks.reduce((sum, c) => {
    if (c.status === "passed") return sum + c.weight;
    if (c.status === "warning") return sum + c.weight * 0.5;
    return sum;
  }, 0);

  return {
    heuristicScore: maxScore > 0 ? Math.round((earned / maxScore) * 100) : 0,
    maxScore: 100,
    passed: checks.filter((c) => c.status === "passed"),
    warnings: checks.filter((c) => c.status === "warning"),
    issues: checks.filter((c) => c.status === "issue"),
    recommendations: checks.map((c) => c.recommendation).filter((r): r is string => Boolean(r)),
  };
}
