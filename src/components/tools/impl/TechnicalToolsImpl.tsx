"use client";

import React, { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { CodePreview } from "../CodePreview";
import { CopyButton, DownloadButton } from "../ActionButtons";
import { HtmlSourceInput } from "../HtmlSourceInput";
import { ValidationMessages } from "../ValidationMessages";
import {
  analyzeUrlStructure,
  cleanUrlParameters,
  extractLinksFromHtml,
  generateHreflangOutput,
  generateHtmlSitemap,
  generateRedirectRules,
  generateRobotsTxt,
  generateSeoSlug,
  generateXmlSitemap,
  testRobotsTxtRule,
  validateHreflangTags,
  validateRobotsTxt,
  validateXmlSitemap,
  type RobotsRuleGroup,
} from "@/lib/seo/technical";

const SAMPLE_ROBOTS = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /search?

Sitemap: https://seo.toolvedika.com/sitemap.xml`;

const SAMPLE_SITEMAP = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://seo.toolvedika.com/</loc>
    <lastmod>2026-12-22</lastmod>
  </url>
  <url>
    <loc>https://seo.toolvedika.com/meta-tag-generator/</loc>
    <lastmod>2026-12-22</lastmod>
  </url>
</urlset>`;

export function TechnicalToolsImpl({ slug }: { slug: string }) {
  switch (slug) {
    case "robots-txt-generator":
      return <RobotsTxtGenerator />;
    case "robots-txt-validator":
      return <RobotsTxtValidator />;
    case "robots-txt-rule-tester":
      return <RobotsTxtRuleTester />;
    case "xml-sitemap-generator":
      return <XmlSitemapGenerator />;
    case "xml-sitemap-validator":
      return <XmlSitemapValidator />;
    case "html-sitemap-generator":
      return <HtmlSitemapGenerator />;
    case "hreflang-tag-generator":
      return <HreflangTagGenerator />;
    case "hreflang-tag-validator":
      return <HreflangTagValidator />;
    case "redirect-rule-generator":
      return <RedirectRuleGenerator defaultTarget="cloudflare" />;
    case "htaccess-redirect-generator":
      return <RedirectRuleGenerator defaultTarget="htaccess" />;
    case "nginx-redirect-generator":
      return <RedirectRuleGenerator defaultTarget="nginx" />;
    case "url-parameter-cleaner":
      return <UrlParameterCleaner />;
    case "seo-friendly-url-generator":
      return <SeoFriendlyUrlGenerator />;
    case "url-structure-analyzer":
      return <UrlStructureAnalyzer />;
    case "internal-link-analyzer":
      return <LinkExtractorMode mode="internal" />;
    case "external-link-extractor":
      return <LinkExtractorMode mode="external" />;
    default:
      return null;
  }
}

function RobotsTxtGenerator() {
  const [groups, setGroups] = useState<RobotsRuleGroup[]>([
    { userAgent: "*", allow: ["/"], disallow: ["/admin/", "/private/"], crawlDelay: "" },
  ]);
  const [sitemaps, setSitemaps] = useState("https://seo.toolvedika.com/sitemap.xml");
  const [customLines, setCustomLines] = useState("");

  const output = useMemo(
    () =>
      generateRobotsTxt({
        groups,
        sitemaps: sitemaps.split("\n"),
        customLines,
      }),
    [groups, sitemaps, customLines]
  );

  const updateGroup = (idx: number, patch: Partial<RobotsRuleGroup>) => {
    setGroups((prev) => prev.map((g, i) => (i === idx ? { ...g, ...patch } : g)));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {groups.map((g, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold">User-agent Group #{idx + 1}</h3>
              {groups.length > 1 && (
                <button
                  type="button"
                  onClick={() => setGroups((prev) => prev.filter((_, i) => i !== idx))}
                  className="text-xs font-semibold text-red-600 hover:underline"
                >
                  Remove
                </button>
              )}
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold">User-agent</label>
                <input
                  type="text"
                  value={g.userAgent}
                  onChange={(e) => updateGroup(idx, { userAgent: e.target.value })}
                  placeholder="* or Googlebot"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
              <div>
                <label className="text-xs font-semibold">Crawl-delay (optional, seconds)</label>
                <input
                  type="text"
                  value={g.crawlDelay || ""}
                  onChange={(e) => updateGroup(idx, { crawlDelay: e.target.value })}
                  placeholder="Optional"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
              <div>
                <label className="text-xs font-semibold">Allow Paths (one per line)</label>
                <textarea
                  value={g.allow.join("\n")}
                  onChange={(e) => updateGroup(idx, { allow: e.target.value.split("\n") })}
                  rows={3}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
              <div>
                <label className="text-xs font-semibold">Disallow Paths (one per line)</label>
                <textarea
                  value={g.disallow.join("\n")}
                  onChange={(e) => updateGroup(idx, { disallow: e.target.value.split("\n") })}
                  rows={3}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-2.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-900"
                />
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            setGroups((prev) => [...prev, { userAgent: "Googlebot", allow: [], disallow: ["/tmp/"] }])
          }
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          <Plus className="h-3.5 w-3.5" /> Add User-agent Group
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">Sitemap URLs (one per line)</label>
          <textarea
            value={sitemaps}
            onChange={(e) => setSitemaps(e.target.value)}
            rows={3}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Custom Directives / Comments</label>
          <textarea
            value={customLines}
            onChange={(e) => setCustomLines(e.target.value)}
            rows={3}
            placeholder="# Optional comments or custom lines"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      <CodePreview title="Generated robots.txt" code={output} filename="robots.txt" />
    </div>
  );
}

function RobotsTxtValidator() {
  const [content, setContent] = useState(SAMPLE_ROBOTS);
  const res = useMemo(() => validateRobotsTxt(content), [content]);

  return (
    <div className="space-y-5">
      <HtmlSourceInput
        value={content}
        onChange={setContent}
        label="robots.txt Content"
        accept=".txt"
        allowUrlFetch={false}
        rows={8}
      />
      <div className="flex flex-wrap gap-4 text-sm">
        <span>Groups: <strong>{res.groupCount}</strong></span>
        <span>Sitemaps: <strong>{res.sitemapCount}</strong></span>
      </div>
      {res.issues.length > 0 ? (
        <ValidationMessages messages={res.issues} />
      ) : (
        <ValidationMessages
          messages={[{ level: "success", message: "robots.txt syntax is valid with no errors or warnings." }]}
        />
      )}
    </div>
  );
}

function RobotsTxtRuleTester() {
  const [robots, setRobots] = useState(SAMPLE_ROBOTS);
  const [userAgent, setUserAgent] = useState("Googlebot");
  const [testUrl, setTestUrl] = useState("https://seo.toolvedika.com/admin/settings");

  const res = useMemo(() => testRobotsTxtRule(robots, userAgent, testUrl), [robots, userAgent, testUrl]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">User-agent</label>
          <input
            type="text"
            value={userAgent}
            onChange={(e) => setUserAgent(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">URL or Path to Test</label>
          <input
            type="text"
            value={testUrl}
            onChange={(e) => setTestUrl(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-semibold">robots.txt Rules</label>
        <textarea
          value={robots}
          onChange={(e) => setRobots(e.target.value)}
          rows={6}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      <div
        className={`rounded-2xl border p-4 ${
          res.allowed
            ? "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
            : "border-red-200 bg-red-50 text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
        }`}
      >
        <div className="text-base font-bold">
          {res.allowed ? "ALLOWED" : "DISALLOWED"} for {userAgent || "*"}
        </div>
        <p className="mt-1 text-sm">
          Tested path: <code className="font-mono">{res.testedPath}</code>
        </p>
        {res.matchedRule ? (
          <p className="mt-1 text-xs">
            Matched line {res.matchedRule.line} ({res.matchedRule.type}: {res.matchedRule.pattern})
          </p>
        ) : (
          <p className="mt-1 text-xs">No explicit Allow/Disallow matched; allowed by default.</p>
        )}
      </div>
    </div>
  );
}

function XmlSitemapGenerator() {
  const [bulkUrls, setBulkUrls] = useState(
    "https://seo.toolvedika.com/\nhttps://seo.toolvedika.com/meta-tag-generator/\nhttps://seo.toolvedika.com/xml-sitemap-generator/"
  );
  const [lastmod, setLastmod] = useState("2026-12-22");
  const [includeOptional, setIncludeOptional] = useState(false);
  const [changefreq, setChangefreq] = useState("weekly");
  const [priority, setPriority] = useState("0.8");

  const res = useMemo(() => {
    const entries = bulkUrls
      .split(/\n+/)
      .map((loc) => loc.trim())
      .filter(Boolean)
      .map((loc) => ({ loc, lastmod, changefreq, priority }));
    return generateXmlSitemap(entries, { includeOptionalFields: includeOptional });
  }, [bulkUrls, lastmod, includeOptional, changefreq, priority]);

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">URLs (one absolute URL per line, max 50,000)</label>
        <textarea
          value={bulkUrls}
          onChange={(e) => setBulkUrls(e.target.value)}
          rows={6}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="text-sm font-semibold">Last Modified Date (YYYY-MM-DD)</label>
          <input
            type="date"
            value={lastmod}
            onChange={(e) => setLastmod(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="flex items-end sm:col-span-2">
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={includeOptional}
              onChange={(e) => setIncludeOptional(e.target.checked)}
              className="h-4 w-4 accent-blue-600"
            />
            Include optional &lt;changefreq&gt; &amp; &lt;priority&gt; (ignored by Google for ranking/crawling)
          </label>
        </div>
        {includeOptional && (
          <>
            <div>
              <label className="text-sm font-semibold">changefreq</label>
              <select
                value={changefreq}
                onChange={(e) => setChangefreq(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="daily">daily</option>
                <option value="weekly">weekly</option>
                <option value="monthly">monthly</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold">priority</label>
              <input
                type="text"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </>
        )}
      </div>

      {(res.duplicatesRemoved > 0 || res.invalidUrls.length > 0) && (
        <ValidationMessages
          messages={[
            ...(res.duplicatesRemoved > 0
              ? [{ level: "info" as const, message: `Removed ${res.duplicatesRemoved} duplicate URL(s).` }]
              : []),
            ...(res.invalidUrls.length > 0
              ? [{ level: "warning" as const, message: `Skipped ${res.invalidUrls.length} invalid non-HTTP(S) URL(s).` }]
              : []),
          ]}
        />
      )}

      <CodePreview
        title={`Generated sitemap.xml (${res.validCount} URLs)`}
        code={res.xml}
        filename="sitemap.xml"
        mimeType="application/xml;charset=utf-8"
      />
    </div>
  );
}

function XmlSitemapValidator() {
  const [xml, setXml] = useState(SAMPLE_SITEMAP);
  const res = useMemo(() => validateXmlSitemap(xml), [xml]);

  return (
    <div className="space-y-5">
      <HtmlSourceInput
        value={xml}
        onChange={setXml}
        label="sitemap.xml Content"
        accept=".xml,.txt"
        rows={8}
      />
      <div className="flex flex-wrap gap-4 text-sm">
        <span>Type: <strong>{res.type}</strong></span>
        <span>URLs found: <strong>{res.urlCount}</strong></span>
        <span>Duplicates: <strong>{res.duplicateCount}</strong></span>
      </div>
      <ValidationMessages
        messages={[
          ...res.errors.map((e) => ({ level: "error" as const, message: e })),
          ...res.warnings.map((w) => ({ level: "warning" as const, message: w })),
          ...(res.valid && res.errors.length === 0
            ? [{ level: "success" as const, message: "XML sitemap is well-formed and valid." }]
            : []),
        ]}
      />
    </div>
  );
}

function HtmlSitemapGenerator() {
  const [raw, setRaw] = useState(
    "Home | https://seo.toolvedika.com/\nMeta Tag Generator | https://seo.toolvedika.com/meta-tag-generator/\nXML Sitemap Generator | https://seo.toolvedika.com/xml-sitemap-generator/"
  );
  const [groupByPath, setGroupByPath] = useState(true);
  const html = useMemo(() => generateHtmlSitemap(raw, groupByPath), [raw, groupByPath]);

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">URLs or &ldquo;Title | URL&rdquo; pairs (one per line)</label>
        <textarea
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          rows={6}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
        />
      </div>
      <label className="inline-flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={groupByPath}
          onChange={(e) => setGroupByPath(e.target.checked)}
          className="h-4 w-4 accent-blue-600"
        />
        Group links by top-level URL path
      </label>
      <CodePreview
        title="HTML Sitemap"
        code={html}
        filename="sitemap.html"
        mimeType="text/html;charset=utf-8"
      />
    </div>
  );
}

function HreflangTagGenerator() {
  const [entries, setEntries] = useState([
    { code: "en-US", url: "https://example.com/en-us/" },
    { code: "en-GB", url: "https://example.com/en-gb/" },
    { code: "x-default", url: "https://example.com/" },
  ]);
  const [format, setFormat] = useState<"html" | "xml">("html");

  const output = useMemo(() => generateHreflangOutput(entries, format), [entries, format]);

  return (
    <div className="space-y-5">
      <div className="space-y-2.5">
        {entries.map((entry, idx) => (
          <div key={idx} className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={entry.code}
              onChange={(e) =>
                setEntries((prev) =>
                  prev.map((item, i) => (i === idx ? { ...item, code: e.target.value } : item))
                )
              }
              placeholder="en-US or x-default"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm sm:w-40 dark:border-slate-700 dark:bg-slate-950"
            />
            <input
              type="url"
              value={entry.url}
              onChange={(e) =>
                setEntries((prev) =>
                  prev.map((item, i) => (i === idx ? { ...item, url: e.target.value } : item))
                )
              }
              placeholder="https://example.com/..."
              className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
            {entries.length > 1 && (
              <button
                type="button"
                onClick={() => setEntries((prev) => prev.filter((_, i) => i !== idx))}
                aria-label="Remove row"
                className="rounded-xl border border-slate-200 px-3 py-2 text-red-600 hover:bg-red-50 dark:border-slate-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setEntries((prev) => [...prev, { code: "es", url: "https://example.com/es/" }])}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold dark:border-slate-700"
        >
          <Plus className="h-3.5 w-3.5" /> Add Language
        </button>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFormat("html")}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
              format === "html" ? "bg-blue-600 text-white" : "border border-slate-200 dark:border-slate-700"
            }`}
          >
            HTML &lt;link&gt;
          </button>
          <button
            type="button"
            onClick={() => setFormat("xml")}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
              format === "xml" ? "bg-blue-600 text-white" : "border border-slate-200 dark:border-slate-700"
            }`}
          >
            XML Sitemap
          </button>
        </div>
      </div>

      <CodePreview title="Generated Hreflang Tags" code={output} />
    </div>
  );
}

function HreflangTagValidator() {
  const [html, setHtml] = useState(
    `<link rel="alternate" hreflang="en-US" href="https://example.com/en-us/" />\n<link rel="alternate" hreflang="en-UK" href="https://example.com/en-gb/" />\n<link rel="alternate" hreflang="x-default" href="https://example.com/" />`
  );
  const res = useMemo(() => validateHreflangTags(html), [html]);

  return (
    <div className="space-y-5">
      <HtmlSourceInput value={html} onChange={setHtml} label="HTML or Hreflang Links" rows={6} />
      {res.globalIssues.length > 0 && (
        <ValidationMessages messages={res.globalIssues.map((m) => ({ level: "error", message: m }))} />
      )}
      <div className="space-y-2.5">
        {res.entries.map((entry, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="rounded bg-blue-50 px-2 py-0.5 font-mono text-xs font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                {entry.hreflang}
              </span>
              <span className="break-all text-slate-600 dark:text-slate-300">{entry.href}</span>
            </div>
            {entry.issues.length > 0 ? (
              <ul className="mt-2 list-disc pl-5 text-xs text-amber-700 dark:text-amber-300">
                {entry.issues.map((iss) => (
                  <li key={iss}>{iss}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                Valid hreflang syntax
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function RedirectRuleGenerator({
  defaultTarget,
}: {
  defaultTarget: "cloudflare" | "htaccess" | "nginx";
}) {
  const [bulk, setBulk] = useState("/old-blog/ -> /blog/\n/contact-us -> /contact/");
  const [status, setStatus] = useState<301 | 302>(301);
  const [target, setTarget] = useState<"cloudflare" | "htaccess" | "nginx">(defaultTarget);

  const output = useMemo(() => {
    const rules = bulk
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.split(/\s*->\s*|\s*,\s*|\s+/);
        return { from: parts[0] || "", to: parts[1] || "" };
      });
    return generateRedirectRules(rules, status, target);
  }, [bulk, status, target]);

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">
          Redirect Pairs (format: <code>/old-path -&gt; /new-path</code>, one per line)
        </label>
        <textarea
          value={bulk}
          onChange={(e) => setBulk(e.target.value)}
          rows={6}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      <div className="flex flex-wrap gap-4">
        <select
          value={status}
          onChange={(e) => setStatus(Number(e.target.value) as 301 | 302)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        >
          <option value={301}>301 Permanent Redirect</option>
          <option value={302}>302 Temporary Redirect</option>
        </select>

        <select
          value={target}
          onChange={(e) => setTarget(e.target.value as "cloudflare" | "htaccess" | "nginx")}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        >
          <option value="cloudflare">Cloudflare Pages (_redirects)</option>
          <option value="htaccess">Apache (.htaccess)</option>
          <option value="nginx">Nginx (server block)</option>
        </select>
      </div>

      <CodePreview
        title="Generated Redirect Rules"
        code={output}
        filename={
          target === "cloudflare"
            ? "_redirects"
            : target === "htaccess"
            ? ".htaccess"
            : "redirects.conf"
        }
      />
    </div>
  );
}

function UrlParameterCleaner() {
  const [raw, setRaw] = useState(
    "https://example.com/product?id=42&utm_source=newsletter&fbclid=abc123\nhttps://example.com/blog/?gclid=xyz"
  );
  const [mode, setMode] = useState<"tracking-only" | "all">("tracking-only");
  const [customStrip, setCustomStrip] = useState("");

  const rows = useMemo(() => cleanUrlParameters(raw, mode, customStrip), [raw, mode, customStrip]);
  const cleanedText = rows.map((r) => r.cleaned).join("\n");

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">URLs (one per line)</label>
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            rows={5}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="space-y-3">
          <label className="text-sm font-semibold">Cleaning Mode</label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as "tracking-only" | "all")}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="tracking-only">Strip Tracking Params (utm_*, gclid, fbclid, etc.)</option>
            <option value="all">Strip All Query Parameters</option>
          </select>
          <label className="block text-sm font-semibold">Custom Params to Strip (optional)</label>
          <input
            type="text"
            value={customStrip}
            onChange={(e) => setCustomStrip(e.target.value)}
            placeholder="sessionid, ref_code"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <CopyButton text={cleanedText} label="Copy Cleaned URLs" />
        <DownloadButton content={cleanedText} filename="cleaned-urls.txt" />
      </div>

      <div className="space-y-2">
        {rows.map((r, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 font-mono text-xs dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="break-all text-slate-900 dark:text-slate-100">{r.cleaned}</div>
            <div className="mt-1 text-[11px] text-slate-500">
              {r.valid ? `Removed ${r.removedCount} parameter(s)` : "Invalid URL"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SeoFriendlyUrlGenerator() {
  const [titles, setTitles] = useState(
    "10 Best Ways to Improve Your Site's SEO in 2026!\nCafé & Bakery Menu Guide"
  );
  const [baseUrl, setBaseUrl] = useState("https://example.com/blog/");
  const [removeStopWords, setRemoveStopWords] = useState(true);

  const slugs = useMemo(
    () =>
      titles
        .split(/\n+/)
        .map((t) => t.trim())
        .filter(Boolean)
        .map((t) => {
          const slug = generateSeoSlug(t, { removeStopWords });
          const cleanBase = baseUrl.trim().replace(/\/+$/, "");
          return cleanBase ? `${cleanBase}/${slug}/` : slug;
        }),
    [titles, baseUrl, removeStopWords]
  );

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">Page Titles (one per line)</label>
          <textarea
            value={titles}
            onChange={(e) => setTitles(e.target.value)}
            rows={5}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="space-y-3">
          <label className="text-sm font-semibold">Base URL Prefix (optional)</label>
          <input
            type="url"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
          <label className="inline-flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={removeStopWords}
              onChange={(e) => setRemoveStopWords(e.target.checked)}
              className="h-4 w-4 accent-blue-600"
            />
            Remove common stop words (a, the, and, of, to, in)
          </label>
        </div>
      </div>

      <CodePreview title="SEO-Friendly URLs / Slugs" code={slugs.join("\n")} />
    </div>
  );
}

function UrlStructureAnalyzer() {
  const [urls, setUrls] = useState(
    "https://seo.toolvedika.com/xml-sitemap-generator/\nhttp://example.com/Blog_Posts/2026/My_Article?sort=asc&ref=1&view=grid"
  );

  const results = useMemo(
    () =>
      urls
        .split(/\n+/)
        .map((u) => u.trim())
        .filter(Boolean)
        .map((u) => ({ url: u, ...analyzeUrlStructure(u) })),
    [urls]
  );

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">URLs to Analyze (one per line)</label>
        <textarea
          value={urls}
          onChange={(e) => setUrls(e.target.value)}
          rows={4}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      <div className="space-y-3">
        {results.map((r, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="break-all font-mono text-xs font-semibold">{r.url}</div>
            <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400">
              <span>Protocol: <strong>{r.protocol || "—"}</strong></span>
              <span>Depth: <strong>{r.depth}</strong></span>
              <span>Length: <strong>{r.length} chars</strong></span>
              <span>Query Params: <strong>{r.queryParams}</strong></span>
            </div>
            {r.issues.length > 0 ? (
              <ul className="mt-2 list-disc pl-5 text-xs text-amber-700 dark:text-amber-300">
                {r.issues.map((iss) => (
                  <li key={iss}>{iss}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Clean SEO-friendly URL structure
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function LinkExtractorMode({ mode }: { mode: "internal" | "external" }) {
  const [baseUrl, setBaseUrl] = useState("https://seo.toolvedika.com");
  const [html, setHtml] = useState(
    `<nav><a href="/">Home</a> <a href="/meta-tag-generator/">Meta Tag Generator</a></nav>\n<p>Check <a href="https://developers.google.com/search" rel="noopener noreferrer" target="_blank">Google Search Central</a>.</p>`
  );

  const links = useMemo(() => {
    const all = extractLinksFromHtml(html, baseUrl);
    return mode === "internal"
      ? all.filter((l) => l.isInternal)
      : all.filter((l) => !l.isInternal && l.isHttp);
  }, [html, baseUrl, mode]);

  const csv = [
    "URL,Anchor Text,Rel,Target",
    ...links.map(
      (l) =>
        `"${l.resolvedUrl.replace(/"/g, '""')}","${l.text.replace(/"/g, '""')}","${l.rel}","${l.target}"`
    ),
  ].join("\n");

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">Site Base URL (for internal vs. external classification)</label>
        <input
          type="url"
          value={baseUrl}
          onChange={(e) => setBaseUrl(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </div>
      <HtmlSourceInput value={html} onChange={setHtml} rows={6} />
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold">
          Found {links.length} {mode} link(s)
        </span>
        <DownloadButton
          content={csv}
          filename={`${mode}-links.csv`}
          mimeType="text/csv;charset=utf-8"
          label="Export CSV"
        />
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-950">
            <tr>
              <th className="px-4 py-2.5">URL</th>
              <th className="px-4 py-2.5">Anchor Text</th>
              <th className="px-4 py-2.5">Rel</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {links.map((l, i) => (
              <tr key={i}>
                <td className="break-all px-4 py-2.5 font-mono text-xs">{l.resolvedUrl}</td>
                <td className="px-4 py-2.5">{l.text || "(empty)"}</td>
                <td className="px-4 py-2.5 font-mono text-xs">{l.rel || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
