/**
 * Escapes special HTML characters to prevent broken attributes or XSS.
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Escapes special XML characters (&, <, >, ", ').
 */
export function escapeXml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Validates whether a string is a valid http(s) absolute URL.
 */
export function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Estimates rendered Google SERP pixel width for a string using character-width heuristics.
 */
export function estimatePixelWidth(text: string, fontSizePx = 20): number {
  const scale = fontSizePx / 20;
  let width = 0;
  for (const ch of text) {
    if ("ilI.,;:'|`!".includes(ch)) width += 5.2;
    else if ("fjrt()[]{}\\/\"-".includes(ch)) width += 6.6;
    else if ("MW@#%&".includes(ch)) width += 15.5;
    else if ("ABCDEFGHJKLNOPQRSTUVWXYZ".includes(ch)) width += 12.6;
    else if (ch === " ") width += 5.5;
    else if (ch === "m" || ch === "w") width += 14.2;
    else if (ch >= "0" && ch <= "9") width += 10.2;
    else width += 9.8;
  }
  return Math.round(width * scale);
}

/**
 * Safely parses HTML in browser DOMParser without executing scripts,
 * or falls back to lightweight regex extraction in non-DOM environments (Node tests).
 */
export function parseHtmlDocument(html: string): Document | null {
  if (typeof DOMParser !== "undefined") {
    const parser = new DOMParser();
    return parser.parseFromString(html, "text/html");
  }
  return null;
}

/**
 * Extracts visible plain text from HTML or plain text input.
 */
export function extractPlainText(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";

  const doc = parseHtmlDocument(trimmed);
  if (doc) {
    const clone = doc.body.cloneNode(true) as HTMLElement;
    clone.querySelectorAll("script, style, noscript, svg, template").forEach((el) => el.remove());
    return (clone.textContent || "").replace(/\s+/g, " ").trim();
  }

  return trimmed
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}
