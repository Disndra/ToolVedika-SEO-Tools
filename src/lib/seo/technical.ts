import { escapeHtml, escapeXml, isValidHttpUrl, parseHtmlDocument } from "./escape";

export interface RobotsRuleGroup {
  userAgent: string;
  allow: string[];
  disallow: string[];
  crawlDelay?: string;
}

export function generateRobotsTxt(params: {
  groups: RobotsRuleGroup[];
  sitemaps: string[];
  customLines?: string;
}): string {
  const blocks: string[] = [];

  for (const g of params.groups) {
    const ua = g.userAgent.trim() || "*";
    const lines = [`User-agent: ${ua}`];
    for (const a of g.allow.map((x) => x.trim()).filter(Boolean)) {
      lines.push(`Allow: ${a}`);
    }
    for (const d of g.disallow.map((x) => x.trim()).filter(Boolean)) {
      lines.push(`Disallow: ${d}`);
    }
    if (g.crawlDelay && g.crawlDelay.trim()) {
      lines.push(`Crawl-delay: ${g.crawlDelay.trim()}`);
    }
    blocks.push(lines.join("\n"));
  }

  const sitemaps = params.sitemaps.map((s) => s.trim()).filter(Boolean);
  if (sitemaps.length > 0) {
    blocks.push(sitemaps.map((s) => `Sitemap: ${s}`).join("\n"));
  }

  if (params.customLines && params.customLines.trim()) {
    blocks.push(params.customLines.trim());
  }

  return blocks.join("\n\n");
}

export interface RobotsValidationIssue {
  line: number;
  level: "error" | "warning" | "info";
  message: string;
}

export function validateRobotsTxt(content: string): {
  valid: boolean;
  issues: RobotsValidationIssue[];
  groupCount: number;
  sitemapCount: number;
} {
  const lines = content.split(/\r?\n/);
  const issues: RobotsValidationIssue[] = [];
  let hasUserAgent = false;
  let groupCount = 0;
  let sitemapCount = 0;
  let currentUa = "";

  lines.forEach((rawLine, index) => {
    const lineNum = index + 1;
    const withoutComment = rawLine.split("#")[0].trim();
    if (!withoutComment) return;

    const colonIdx = withoutComment.indexOf(":");
    if (colonIdx === -1) {
      issues.push({
        line: lineNum,
        level: "error",
        message: "Missing colon ':' in directive.",
      });
      return;
    }

    const directive = withoutComment.slice(0, colonIdx).trim().toLowerCase();
    const value = withoutComment.slice(colonIdx + 1).trim();

    if (directive === "user-agent") {
      if (!value) {
        issues.push({ line: lineNum, level: "error", message: "Empty User-agent value." });
      }
      hasUserAgent = true;
      currentUa = value;
      groupCount++;
    } else if (directive === "disallow" || directive === "allow") {
      if (!hasUserAgent) {
        issues.push({
          line: lineNum,
          level: "error",
          message: `'${directive}' appears before any User-agent directive.`,
        });
      }
      if (directive === "disallow" && value === "/" && currentUa === "*") {
        issues.push({
          line: lineNum,
          level: "warning",
          message: "Disallow: / under User-agent: * blocks the entire site from crawling.",
        });
      }
      if (value && !value.startsWith("/") && !value.startsWith("*")) {
        issues.push({
          line: lineNum,
          level: "warning",
          message: `Path '${value}' should usually start with '/' or '*'.`,
        });
      }
    } else if (directive === "sitemap") {
      sitemapCount++;
      if (!isValidHttpUrl(value)) {
        issues.push({
          line: lineNum,
          level: "error",
          message: `Sitemap URL '${value}' must be an absolute http(s) URL.`,
        });
      }
    } else if (directive === "crawl-delay") {
      if (isNaN(Number(value)) || Number(value) < 0) {
        issues.push({ line: lineNum, level: "error", message: "Crawl-delay must be a non-negative number." });
      } else {
        issues.push({
          line: lineNum,
          level: "info",
          message: "Note: Googlebot ignores Crawl-delay; Bing and Yandex may honor it.",
        });
      }
    } else if (directive === "host") {
      issues.push({
        line: lineNum,
        level: "info",
        message: "Non-standard Host directive (legacy Yandex extension).",
      });
    } else {
      issues.push({
        line: lineNum,
        level: "warning",
        message: `Unknown or non-standard directive '${directive}'.`,
      });
    }
  });

  if (groupCount === 0 && content.trim().length > 0) {
    issues.push({ line: 1, level: "error", message: "No User-agent directive found." });
  }

  return {
    valid: !issues.some((i) => i.level === "error"),
    issues,
    groupCount,
    sitemapCount,
  };
}

function robotsPatternToRegex(pattern: string): RegExp {
  const hasEndAnchor = pattern.endsWith("$");
  const clean = hasEndAnchor ? pattern.slice(0, -1) : pattern;
  const escaped = clean
    .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*");
  return new RegExp(`^${escaped}${hasEndAnchor ? "$" : ""}`);
}

export function testRobotsTxtRule(
  robotsContent: string,
  userAgent: string,
  targetUrlOrPath: string
): {
  allowed: boolean;
  matchedRule: { type: "allow" | "disallow"; pattern: string; line: number; userAgent: string } | null;
  testedPath: string;
} {
  let path = targetUrlOrPath.trim() || "/";
  if (/^https?:\/\//i.test(path)) {
    try {
      const u = new URL(path);
      path = `${u.pathname}${u.search}`;
    } catch {
      // Keep as-is
    }
  }
  if (!path.startsWith("/")) path = `/${path}`;

  const targetUa = userAgent.trim().toLowerCase() || "*";
  const lines = robotsContent.split(/\r?\n/);

  interface ParsedGroup {
    agents: string[];
    rules: Array<{ type: "allow" | "disallow"; pattern: string; line: number }>;
  }

  const groups: ParsedGroup[] = [];
  let current: ParsedGroup | null = null;
  let lastWasUa = false;

  lines.forEach((raw, idx) => {
    const clean = raw.split("#")[0].trim();
    if (!clean) return;
    const colon = clean.indexOf(":");
    if (colon === -1) return;
    const key = clean.slice(0, colon).trim().toLowerCase();
    const val = clean.slice(colon + 1).trim();

    if (key === "user-agent") {
      if (!current || !lastWasUa) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(val.toLowerCase());
      lastWasUa = true;
    } else if ((key === "allow" || key === "disallow") && current) {
      lastWasUa = false;
      if (val) {
        current.rules.push({ type: key, pattern: val, line: idx + 1 });
      }
    } else {
      lastWasUa = false;
    }
  });

  // Find most specific matching user-agent group
  const exactGroups = groups.filter((g) => g.agents.some((a) => a !== "*" && targetUa.includes(a)));
  const wildcardGroups = groups.filter((g) => g.agents.includes("*"));
  const candidateGroups = exactGroups.length > 0 ? exactGroups : wildcardGroups;

  let bestMatch: {
    type: "allow" | "disallow";
    pattern: string;
    line: number;
    userAgent: string;
    score: number;
  } | null = null;

  for (const g of candidateGroups) {
    for (const r of g.rules) {
      const regex = robotsPatternToRegex(r.pattern);
      if (regex.test(path)) {
        const score = r.pattern.length;
        if (
          !bestMatch ||
          score > bestMatch.score ||
          (score === bestMatch.score && r.type === "allow" && bestMatch.type === "disallow")
        ) {
          bestMatch = {
            ...r,
            userAgent: g.agents.join(", "),
            score,
          };
        }
      }
    }
  }

  return {
    allowed: bestMatch ? bestMatch.type === "allow" : true,
    matchedRule: bestMatch
      ? {
          type: bestMatch.type,
          pattern: bestMatch.pattern,
          line: bestMatch.line,
          userAgent: bestMatch.userAgent,
        }
      : null,
    testedPath: path,
  };
}

export interface SitemapUrlEntry {
  loc: string;
  lastmod?: string;
  changefreq?: string;
  priority?: string;
}

export function generateXmlSitemap(
  entries: SitemapUrlEntry[],
  options: { includeOptionalFields?: boolean } = {}
): {
  xml: string;
  validCount: number;
  duplicatesRemoved: number;
  invalidUrls: string[];
} {
  const seen = new Set<string>();
  const invalidUrls: string[] = [];
  let duplicatesRemoved = 0;
  const validEntries: SitemapUrlEntry[] = [];

  for (const entry of entries) {
    const loc = entry.loc.trim();
    if (!loc) continue;
    if (!isValidHttpUrl(loc)) {
      invalidUrls.push(loc);
      continue;
    }
    if (seen.has(loc)) {
      duplicatesRemoved++;
      continue;
    }
    seen.add(loc);
    validEntries.push({ ...entry, loc });
  }

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const item of validEntries.slice(0, 50000)) {
    lines.push("  <url>");
    lines.push(`    <loc>${escapeXml(item.loc)}</loc>`);
    if (item.lastmod && item.lastmod.trim()) {
      lines.push(`    <lastmod>${escapeXml(item.lastmod.trim())}</lastmod>`);
    }
    if (options.includeOptionalFields) {
      if (item.changefreq) lines.push(`    <changefreq>${escapeXml(item.changefreq)}</changefreq>`);
      if (item.priority) lines.push(`    <priority>${escapeXml(item.priority)}</priority>`);
    }
    lines.push("  </url>");
  }

  lines.push("</urlset>");

  return {
    xml: lines.join("\n"),
    validCount: validEntries.length,
    duplicatesRemoved,
    invalidUrls,
  };
}

export function validateXmlSitemap(xml: string): {
  valid: boolean;
  type: "urlset" | "sitemapindex" | "unknown";
  urlCount: number;
  duplicateCount: number;
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];
  const trimmed = xml.trim();
  if (!trimmed) {
    return { valid: false, type: "unknown", urlCount: 0, duplicateCount: 0, errors: ["Empty XML input."], warnings };
  }

  if (/<!DOCTYPE|<!ENTITY/i.test(trimmed)) {
    errors.push("DOCTYPE/ENTITY declarations are disallowed for XML safety.");
  }

  const locMatches = Array.from(trimmed.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)).map((m) => m[1].trim());
  const isUrlset = /<urlset\b/i.test(trimmed);
  const isIndex = /<sitemapindex\b/i.test(trimmed);

  if (!isUrlset && !isIndex) {
    errors.push("Missing <urlset> or <sitemapindex> root element.");
  }

  if (typeof DOMParser !== "undefined") {
    const parser = new DOMParser();
    const doc = parser.parseFromString(trimmed, "application/xml");
    const parseError = doc.querySelector("parsererror");
    if (parseError) {
      errors.push("XML syntax error: " + (parseError.textContent || "Malformed XML").slice(0, 140));
    }
  }

  const seen = new Set<string>();
  let duplicateCount = 0;
  for (const loc of locMatches) {
    if (!isValidHttpUrl(loc)) {
      errors.push(`Invalid <loc> URL: ${loc.slice(0, 80)}`);
    }
    if (seen.has(loc)) duplicateCount++;
    seen.add(loc);
  }

  if (duplicateCount > 0) {
    warnings.push(`${duplicateCount} duplicate <loc> URL(s) detected.`);
  }
  if (locMatches.length > 50000) {
    errors.push(`Sitemap exceeds 50,000 URL limit (${locMatches.length} found).`);
  }

  return {
    valid: errors.length === 0,
    type: isUrlset ? "urlset" : isIndex ? "sitemapindex" : "unknown",
    urlCount: locMatches.length,
    duplicateCount,
    errors,
    warnings,
  };
}

export function generateHtmlSitemap(rawLines: string, groupByPath = true): string {
  const items = rawLines
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      if (line.includes("|")) {
        const [title, url] = line.split("|").map((s) => s.trim());
        return { title: title || url, url };
      }
      return { title: line, url: line };
    });

  if (!groupByPath) {
    const lis = items
      .map((i) => `    <li><a href="${escapeHtml(i.url)}">${escapeHtml(i.title)}</a></li>`)
      .join("\n");
    return `<nav aria-label="HTML Sitemap">\n  <ul>\n${lis}\n  </ul>\n</nav>`;
  }

  const groups = new Map<string, typeof items>();
  for (const item of items) {
    let section = "Pages";
    try {
      const u = new URL(item.url, "https://example.com");
      const seg = u.pathname.split("/").filter(Boolean)[0];
      if (seg) section = seg.charAt(0).toUpperCase() + seg.slice(1);
      else section = "Home";
    } catch {
      section = "Pages";
    }
    const list = groups.get(section) || [];
    list.push(item);
    groups.set(section, list);
  }

  const sections = Array.from(groups.entries()).map(([section, list]) => {
    const lis = list
      .map((i) => `      <li><a href="${escapeHtml(i.url)}">${escapeHtml(i.title)}</a></li>`)
      .join("\n");
    return `  <section>\n    <h2>${escapeHtml(section)}</h2>\n    <ul>\n${lis}\n    </ul>\n  </section>`;
  });

  return `<nav aria-label="HTML Sitemap">\n${sections.join("\n")}\n</nav>`;
}

export function generateHreflangOutput(
  entries: Array<{ code: string; url: string }>,
  format: "html" | "xml"
): string {
  const valid = entries.filter((e) => e.code.trim() && e.url.trim());
  if (format === "html") {
    return valid
      .map(
        (e) =>
          `<link rel="alternate" hreflang="${escapeHtml(e.code.trim())}" href="${escapeHtml(e.url.trim())}" />`
      )
      .join("\n");
  }
  return valid
    .map(
      (e) =>
        `  <xhtml:link rel="alternate" hreflang="${escapeXml(e.code.trim())}" href="${escapeXml(e.url.trim())}" />`
    )
    .join("\n");
}

export function validateHreflangTags(html: string): {
  entries: Array<{ hreflang: string; href: string; issues: string[] }>;
  globalIssues: string[];
} {
  const entries: Array<{ hreflang: string; href: string; issues: string[] }> = [];
  const globalIssues: string[] = [];
  const regex = /<link\b[^>]*rel=["']alternate["'][^>]*>/gi;
  const matches = html.match(regex) || [];

  const seenCodes = new Set<string>();

  for (const tag of matches) {
    const hlMatch = tag.match(/hreflang=["']([^"']*)["']/i);
    const hrefMatch = tag.match(/href=["']([^"']*)["']/i);
    if (!hlMatch) continue;

    const hreflang = hlMatch[1].trim();
    const href = hrefMatch ? hrefMatch[1].trim() : "";
    const issues: string[] = [];

    if (hreflang.includes("_")) {
      issues.push("Use hyphen '-' instead of underscore '_' (e.g., en-US).");
    }
    if (hreflang.toLowerCase().endsWith("-uk")) {
      issues.push("Use 'GB' instead of 'UK' for United Kingdom (e.g., en-GB).");
    }
    if (
      hreflang !== "x-default" &&
      !/^[a-z]{2,3}(?:-[A-Za-z]{4})?(?:-[A-Z]{2}|\d{3})?$/i.test(hreflang)
    ) {
      issues.push(`Code '${hreflang}' does not match standard ISO 639-1 / 3166-1 format.`);
    }
    if (!isValidHttpUrl(href)) {
      issues.push("Href must be an absolute http(s) URL.");
    }
    if (seenCodes.has(hreflang.toLowerCase())) {
      issues.push(`Duplicate hreflang '${hreflang}'.`);
    }
    seenCodes.add(hreflang.toLowerCase());

    entries.push({ hreflang, href, issues });
  }

  if (entries.length === 0) {
    globalIssues.push("No rel=\"alternate\" hreflang <link> tags found.");
  }

  return { entries, globalIssues };
}

export function generateRedirectRules(
  rules: Array<{ from: string; to: string }>,
  status: 301 | 302,
  target: "cloudflare" | "htaccess" | "nginx"
): string {
  const valid = rules.filter((r) => r.from.trim() && r.to.trim());
  if (target === "cloudflare") {
    return valid.map((r) => `${r.from.trim()} ${r.to.trim()} ${status}`).join("\n");
  }
  if (target === "htaccess") {
    return [
      "RewriteEngine On",
      ...valid.map((r) => {
        const fromPath = r.from.trim().replace(/^\/+/, "");
        const escaped = fromPath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return `RewriteRule ^${escaped}$ ${r.to.trim()} [R=${status},L]`;
      }),
    ].join("\n");
  }
  return valid
    .map((r) => `location = ${r.from.trim()} {\n  return ${status} ${r.to.trim()};\n}`)
    .join("\n\n");
}

const TRACKING_PARAMS = new Set([
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
  "utm_id", "gclid", "fbclid", "msclkid", "mc_cid", "mc_eid", "ref",
]);

export function cleanUrlParameters(
  rawUrls: string,
  mode: "tracking-only" | "all",
  customStripRaw = ""
): Array<{ original: string; cleaned: string; removedCount: number; valid: boolean }> {
  const customSet = new Set(
    customStripRaw.split(/[\n,]+/).map((s) => s.trim().toLowerCase()).filter(Boolean)
  );

  return rawUrls
    .split(/\n+/)
    .map((u) => u.trim())
    .filter(Boolean)
    .map((original) => {
      try {
        const parsed = new URL(original);
        let removedCount = 0;
        if (mode === "all") {
          removedCount = Array.from(parsed.searchParams.keys()).length;
          parsed.search = "";
        } else {
          for (const key of Array.from(parsed.searchParams.keys())) {
            const lower = key.toLowerCase();
            if (TRACKING_PARAMS.has(lower) || customSet.has(lower)) {
              parsed.searchParams.delete(key);
              removedCount++;
            }
          }
        }
        return { original, cleaned: parsed.toString(), removedCount, valid: true };
      } catch {
        return { original, cleaned: original, removedCount: 0, valid: false };
      }
    });
}

const SLUG_STOP_WORDS = new Set(["a", "an", "the", "and", "or", "of", "in", "on", "to", "for", "with"]);

export function generateSeoSlug(
  input: string,
  options: { removeStopWords?: boolean; maxLength?: number } = {}
): string {
  const { removeStopWords = false, maxLength = 75 } = options;
  const normalized = input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .trim();

  let parts = normalized.split(/[\s-]+/).filter(Boolean);
  if (removeStopWords) {
    const filtered = parts.filter((p) => !SLUG_STOP_WORDS.has(p));
    if (filtered.length > 0) parts = filtered;
  }

  let slug = parts.join("-");
  if (maxLength > 0 && slug.length > maxLength) {
    slug = slug.slice(0, maxLength).replace(/-+$/, "");
  }
  return slug;
}

export function analyzeUrlStructure(rawUrl: string): {
  valid: boolean;
  protocol: string;
  host: string;
  depth: number;
  length: number;
  queryParams: number;
  issues: string[];
} {
  try {
    const u = new URL(rawUrl.trim());
    const segments = u.pathname.split("/").filter(Boolean);
    const issues: string[] = [];
    if (u.protocol !== "https:") issues.push("Uses HTTP instead of HTTPS.");
    if (/[A-Z]/.test(u.pathname)) issues.push("Path contains uppercase characters.");
    if (u.pathname.includes("_")) issues.push("Path contains underscores (_); hyphens (-) are preferred.");
    if (segments.length > 4) issues.push(`Deep folder hierarchy (${segments.length} levels).`);
    if (rawUrl.trim().length > 100) issues.push("URL exceeds 100 characters.");
    if (Array.from(u.searchParams.keys()).length > 2) issues.push("Multiple query parameters present.");

    return {
      valid: true,
      protocol: u.protocol.replace(":", ""),
      host: u.host,
      depth: segments.length,
      length: rawUrl.trim().length,
      queryParams: Array.from(u.searchParams.keys()).length,
      issues,
    };
  } catch {
    return {
      valid: false,
      protocol: "",
      host: "",
      depth: 0,
      length: rawUrl.trim().length,
      queryParams: 0,
      issues: ["Invalid URL format. Include https:// or http://."],
    };
  }
}

export interface ExtractedLink {
  href: string;
  resolvedUrl: string;
  text: string;
  rel: string;
  target: string;
  isInternal: boolean;
  isHttp: boolean;
}

export function extractLinksFromHtml(html: string, baseUrl = "https://example.com"): ExtractedLink[] {
  let baseHost = "";
  try {
    baseHost = new URL(baseUrl).hostname.toLowerCase();
  } catch {
    baseHost = "example.com";
  }

  const results: ExtractedLink[] = [];
  const doc = parseHtmlDocument(html);

  const classify = (href: string, text: string, rel: string, target: string) => {
    const trimmedHref = href.trim();
    if (!trimmedHref) return;
    let resolvedUrl = trimmedHref;
    let isInternal = false;
    let isHttp = false;

    if (trimmedHref.startsWith("#")) {
      isInternal = true;
    } else if (/^(mailto:|tel:|javascript:)/i.test(trimmedHref)) {
      isInternal = false;
    } else {
      try {
        const parsed = new URL(trimmedHref, baseUrl.startsWith("http") ? baseUrl : "https://example.com");
        resolvedUrl = parsed.toString();
        isHttp = parsed.protocol === "http:" || parsed.protocol === "https:";
        isInternal = parsed.hostname.toLowerCase() === baseHost;
      } catch {
        isInternal = trimmedHref.startsWith("/");
      }
    }

    results.push({ href: trimmedHref, resolvedUrl, text, rel, target, isInternal, isHttp });
  };

  if (doc) {
    doc.querySelectorAll("a[href]").forEach((a) => {
      classify(
        a.getAttribute("href") || "",
        (a.textContent || "").replace(/\s+/g, " ").trim(),
        (a.getAttribute("rel") || "").trim(),
        (a.getAttribute("target") || "").trim()
      );
    });
  } else {
    const regex = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(html)) !== null) {
      const attrs = m[1];
      const text = m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      const hrefMatch = attrs.match(/href=["']([^"']*)["']/i);
      const relMatch = attrs.match(/rel=["']([^"']*)["']/i);
      const targetMatch = attrs.match(/target=["']([^"']*)["']/i);
      if (hrefMatch) {
        classify(hrefMatch[1], text, relMatch?.[1] || "", targetMatch?.[1] || "");
      }
    }
  }

  return results;
}
