"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { CodePreview } from "../CodePreview";
import { CopyButton, DownloadButton } from "../ActionButtons";
import { HtmlSourceInput } from "../HtmlSourceInput";
import { ValidationMessages } from "../ValidationMessages";
import {
  analyzeAnchorText,
  analyzeImageAltText,
  buildSearchOperatorQuery,
  buildUtmUrl,
  parseUtmUrl,
  runHtmlSeoAudit,
} from "@/lib/seo/utilities";
import { extractLinksFromHtml } from "@/lib/seo/technical";

const SAMPLE_AUDIT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Free Online SEO Tools | ToolVedika</title>
  <meta name="description" content="Free browser-based SEO tools for meta tags, keywords, technical SEO, and structured data." />
  <link rel="canonical" href="https://seo.toolvedika.com/" />
  <meta property="og:title" content="Free Online SEO Tools" />
  <meta property="og:description" content="Browser-based SEO tools." />
  <meta property="og:image" content="https://seo.toolvedika.com/og.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"WebApplication","name":"ToolVedika SEO Tools","url":"https://seo.toolvedika.com/"}</script>
</head>
<body>
  <main>
    <h1>Free Online SEO Tools</h1>
    <p>Explore our <a href="/meta-tag-generator/">Meta Tag Generator</a> and <a href="https://developers.google.com/search" rel="noopener noreferrer">Google Search Central</a>.</p>
    <img src="/diagram.png" alt="Technical SEO workflow diagram" />
    <img src="/hero.jpg" />
  </main>
</body>
</html>`;

export function UtilityToolsImpl({ slug }: { slug: string }) {
  switch (slug) {
    case "google-search-operators-generator":
      return <SearchOperatorsTool />;
    case "utm-link-builder":
      return <UtmBuilderTool />;
    case "utm-parameter-parser":
      return <UtmParserTool />;
    case "image-alt-text-checker":
      return <ImageAltCheckerTool />;
    case "anchor-text-analyzer":
      return <AnchorTextAnalyzerTool />;
    case "html-seo-audit":
      return <HtmlSeoAuditTool />;
    case "seo-checklist-generator":
      return <SeoChecklistTool />;
    case "html-link-extractor":
      return <HtmlLinkExtractorTool />;
    default:
      return null;
  }
}

function SearchOperatorsTool() {
  const [keywords, setKeywords] = useState("technical seo");
  const [exactPhrase, setExactPhrase] = useState("");
  const [excludeWords, setExcludeWords] = useState("pinterest");
  const [site, setSite] = useState("toolvedika.com");
  const [inurl, setInurl] = useState("");
  const [intitle, setIntitle] = useState("");
  const [filetype, setFiletype] = useState("");

  const query = useMemo(
    () =>
      buildSearchOperatorQuery({
        keywords,
        exactPhrase,
        excludeWords,
        site,
        inurl,
        intitle,
        filetype,
      }),
    [keywords, exactPhrase, excludeWords, site, inurl, intitle, filetype]
  );

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div><label className="text-sm font-semibold">Keywords</label><input type="text" value={keywords} onChange={(e) => setKeywords(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Exact Phrase (&quot;...&quot;)</label><input type="text" value={exactPhrase} onChange={(e) => setExactPhrase(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">Exclude Words (-)</label><input type="text" value={excludeWords} onChange={(e) => setExcludeWords(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">site:</label><input type="text" value={site} onChange={(e) => setSite(e.target.value)} placeholder="example.com" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">inurl:</label><input type="text" value={inurl} onChange={(e) => setInurl(e.target.value)} placeholder="blog" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">intitle:</label><input type="text" value={intitle} onChange={(e) => setIntitle(e.target.value)} placeholder="guide" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">filetype:</label><input type="text" value={filetype} onChange={(e) => setFiletype(e.target.value)} placeholder="pdf" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
      </div>

      <CodePreview
        title="Assembled Google Search Query"
        code={query}
        extraActions={
          query ? (
            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(query)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-100 hover:bg-slate-700"
            >
              <span>Search Google</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : null
        }
      />
    </div>
  );
}

function UtmBuilderTool() {
  const [baseUrl, setBaseUrl] = useState("https://seo.toolvedika.com/");
  const [source, setSource] = useState("newsletter");
  const [medium, setMedium] = useState("email");
  const [campaign, setCampaign] = useState("spring_launch");
  const [term, setTerm] = useState("");
  const [content, setContent] = useState("header_cta");
  const [lowercase, setLowercase] = useState(true);

  const res = useMemo(
    () => buildUtmUrl({ baseUrl, source, medium, campaign, term, content, lowercase }),
    [baseUrl, source, medium, campaign, term, content, lowercase]
  );

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2"><label className="text-sm font-semibold">Destination URL (Required)</label><input type="url" value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">utm_source</label><input type="text" value={source} onChange={(e) => setSource(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">utm_medium</label><input type="text" value={medium} onChange={(e) => setMedium(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">utm_campaign</label><input type="text" value={campaign} onChange={(e) => setCampaign(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">utm_term (optional)</label><input type="text" value={term} onChange={(e) => setTerm(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div><label className="text-sm font-semibold">utm_content (optional)</label><input type="text" value={content} onChange={(e) => setContent(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" /></div>
        <div className="flex items-end">
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={lowercase} onChange={(e) => setLowercase(e.target.checked)} className="h-4 w-4 accent-blue-600" />
            Force lowercase UTM values
          </label>
        </div>
      </div>

      {res.error ? (
        <ValidationMessages messages={[{ level: "error", message: res.error }]} />
      ) : (
        <CodePreview title="Generated Campaign URL" code={res.url} />
      )}
    </div>
  );
}

function UtmParserTool() {
  const [url, setUrl] = useState(
    "https://seo.toolvedika.com/?utm_source=newsletter&utm_medium=email&utm_campaign=spring_launch&ref=top"
  );
  const res = useMemo(() => parseUtmUrl(url), [url]);

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">Campaign URL to Parse</label>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-mono text-xs dark:border-slate-700 dark:bg-slate-950"
        />
      </div>
      {res.warnings.length > 0 && (
        <ValidationMessages messages={res.warnings.map((w) => ({ level: "warning", message: w }))} />
      )}
      {res.valid && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase text-slate-500">UTM Parameters</h3>
            <dl className="mt-2 space-y-1.5 text-sm">
              {Object.entries(res.utm).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-2">
                  <dt className="font-mono text-xs text-blue-600 dark:text-blue-400">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase text-slate-500">Base URL &amp; Other Params</h3>
            <p className="mt-2 break-all font-mono text-xs">{res.baseUrl}</p>
            {res.otherParams.length > 0 && (
              <ul className="mt-2 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                {res.otherParams.map((p) => (
                  <li key={p.key}>
                    <code>{p.key}</code> = {p.value}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ImageAltCheckerTool() {
  const [html, setHtml] = useState(SAMPLE_AUDIT_HTML);
  const res = useMemo(() => analyzeImageAltText(html), [html]);

  return (
    <div className="space-y-5">
      <HtmlSourceInput value={html} onChange={setHtml} rows={6} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800"><div className="text-xs text-slate-500">Total Images</div><div className="text-xl font-bold">{res.images.length}</div></div>
        <div className="rounded-xl border border-red-200 bg-red-50/60 p-3 dark:border-red-900/50 dark:bg-red-950/30"><div className="text-xs text-red-700 dark:text-red-300">Missing Alt</div><div className="text-xl font-bold">{res.missingCount}</div></div>
        <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800"><div className="text-xs text-slate-500">Decorative (alt=&quot;&quot;)</div><div className="text-xl font-bold">{res.decorativeCount}</div></div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-900/50 dark:bg-amber-950/30"><div className="text-xs text-amber-700 dark:text-amber-300">Generic Alt</div><div className="text-xl font-bold">{res.genericCount}</div></div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-950">
            <tr><th className="px-4 py-2.5">Image src</th><th className="px-4 py-2.5">Alt Text</th><th className="px-4 py-2.5">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {res.images.map((img, i) => (
              <tr key={i}>
                <td className="break-all px-4 py-2.5 font-mono text-xs">{img.src}</td>
                <td className="px-4 py-2.5">{img.alt === null ? "(no alt attribute)" : img.alt || '(empty "")'}</td>
                <td className="px-4 py-2.5 font-semibold capitalize">{img.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AnchorTextAnalyzerTool() {
  const [html, setHtml] = useState(SAMPLE_AUDIT_HTML);
  const res = useMemo(() => analyzeAnchorText(html), [html]);

  return (
    <div className="space-y-5">
      <HtmlSourceInput value={html} onChange={setHtml} rows={6} />
      <div className="flex flex-wrap gap-4 text-sm">
        <span>Total Links: <strong>{res.totalLinks}</strong></span>
        <span>Empty Anchors: <strong>{res.emptyAnchors}</strong></span>
        <span>Generic Anchors: <strong>{res.genericAnchors}</strong></span>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-950">
            <tr><th className="px-4 py-2.5">Anchor Text</th><th className="px-4 py-2.5">Count</th><th className="px-4 py-2.5">Note</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {res.summary.map((item) => (
              <tr key={item.text}>
                <td className="px-4 py-2.5 font-medium">{item.text}</td>
                <td className="px-4 py-2.5">{item.count}</td>
                <td className="px-4 py-2.5 text-xs">
                  {item.isEmpty ? "Empty anchor text" : item.isGeneric ? "Generic phrase—consider more descriptive text" : "Descriptive"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function HtmlSeoAuditTool() {
  const [html, setHtml] = useState(SAMPLE_AUDIT_HTML);
  const [baseUrl, setBaseUrl] = useState("https://seo.toolvedika.com");
  const audit = useMemo(() => runHtmlSeoAudit(html, baseUrl), [html, baseUrl]);

  return (
    <div className="space-y-6">
      <div>
        <label className="text-sm font-semibold">Page Base URL (optional, for link classification)</label>
        <input type="url" value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
      </div>
      <HtmlSourceInput value={html} onChange={setHtml} rows={8} />

      <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              ToolVedika Heuristic Score (15 Local HTML Checks)
            </div>
            <div className="mt-1 text-3xl font-extrabold text-slate-900 dark:text-white">
              {audit.heuristicScore} / {audit.maxScore}
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Calculated transparently from local HTML checks (Passed = 100%, Warning = 50%, Issue = 0%). Not a Google ranking score.
            </p>
          </div>
          <div className="flex gap-3 text-center text-xs font-semibold">
            <div className="rounded-xl bg-emerald-50 px-4 py-2 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <div className="text-lg font-bold">{audit.passed.length}</div>Passed
            </div>
            <div className="rounded-xl bg-amber-50 px-4 py-2 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              <div className="text-lg font-bold">{audit.warnings.length}</div>Warnings
            </div>
            <div className="rounded-xl bg-red-50 px-4 py-2 text-red-700 dark:bg-red-950/60 dark:text-red-300">
              <div className="text-lg font-bold">{audit.issues.length}</div>Issues
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-red-200 p-4 dark:border-red-900/50">
          <h3 className="text-sm font-bold text-red-700 dark:text-red-300">Issues ({audit.issues.length})</h3>
          <ul className="mt-3 space-y-2.5 text-xs">
            {audit.issues.map((c) => (
              <li key={c.id}><strong>{c.label}:</strong> {c.detail}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-amber-200 p-4 dark:border-amber-900/50">
          <h3 className="text-sm font-bold text-amber-700 dark:text-amber-300">Warnings ({audit.warnings.length})</h3>
          <ul className="mt-3 space-y-2.5 text-xs">
            {audit.warnings.map((c) => (
              <li key={c.id}><strong>{c.label}:</strong> {c.detail}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-emerald-200 p-4 dark:border-emerald-900/50">
          <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-300">Passed Checks ({audit.passed.length})</h3>
          <ul className="mt-3 space-y-2.5 text-xs">
            {audit.passed.map((c) => (
              <li key={c.id}><strong>{c.label}:</strong> {c.detail}</li>
            ))}
          </ul>
        </div>
      </div>

      {audit.recommendations.length > 0 && (
        <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <h3 className="text-sm font-bold">Recommendations</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
            {audit.recommendations.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

const CHECKLIST_ITEMS = [
  { id: "title", group: "On-Page", text: "Unique, descriptive <title> tag on every indexable page" },
  { id: "meta-desc", group: "On-Page", text: "Concise meta description summarizing page value" },
  { id: "h1", group: "On-Page", text: "Single primary <h1> with sequential H2–H6 headings" },
  { id: "alt", group: "On-Page", text: "Descriptive alt attributes on meaningful images" },
  { id: "canonical", group: "Technical", text: "Self-referencing absolute rel='canonical' URL" },
  { id: "robots", group: "Technical", text: "Valid robots.txt at root without blocking CSS/JS or key pages" },
  { id: "sitemap", group: "Technical", text: "XML sitemap submitted and free of 404/noindex URLs" },
  { id: "https", group: "Technical", text: "HTTPS enforced with 301 redirects from HTTP" },
  { id: "schema", group: "Structured Data", text: "Valid Schema.org JSON-LD matching visible content" },
  { id: "og", group: "Social", text: "Open Graph & Twitter Card tags configured" },
];

function SeoChecklistTool() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("toolvedika-seo-checklist");
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem("toolvedika-seo-checklist", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const md = CHECKLIST_ITEMS.map(
    (item) => `- [${checked[item.id] ? "x" : " "}] (${item.group}) ${item.text}`
  ).join("\n");

  const doneCount = CHECKLIST_ITEMS.filter((i) => checked[i.id]).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-bold">
          Completed {doneCount} of {CHECKLIST_ITEMS.length}
        </span>
        <div className="flex gap-2">
          <CopyButton text={md} label="Copy Markdown" />
          <DownloadButton content={md} filename="seo-checklist.md" label="Download .md" />
        </div>
      </div>

      <div className="space-y-2">
        {CHECKLIST_ITEMS.map((item) => (
          <label
            key={item.id}
            className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm dark:border-slate-800 dark:bg-slate-950"
          >
            <input
              type="checkbox"
              checked={Boolean(checked[item.id])}
              onChange={() => toggle(item.id)}
              className="h-4 w-4 accent-blue-600"
            />
            <span className="rounded bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
              {item.group}
            </span>
            <span className={checked[item.id] ? "line-through text-slate-400" : ""}>
              {item.text}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

function HtmlLinkExtractorTool() {
  const [html, setHtml] = useState(SAMPLE_AUDIT_HTML);
  const [baseUrl, setBaseUrl] = useState("https://seo.toolvedika.com");
  const [filter, setFilter] = useState<"all" | "internal" | "external">("all");

  const links = useMemo(() => {
    const all = extractLinksFromHtml(html, baseUrl);
    if (filter === "internal") return all.filter((l) => l.isInternal);
    if (filter === "external") return all.filter((l) => !l.isInternal);
    return all;
  }, [html, baseUrl, filter]);

  const urlList = links.map((l) => l.resolvedUrl).join("\n");

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">Base URL</label>
        <input type="url" value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
      </div>
      <HtmlSourceInput value={html} onChange={setHtml} rows={6} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          {(["all", "internal", "external"] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} className={`rounded-xl px-3.5 py-2 text-xs font-semibold capitalize ${filter === f ? "bg-blue-600 text-white" : "border border-slate-200 dark:border-slate-700"}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <CopyButton text={urlList} label="Copy URLs" />
          <DownloadButton content={urlList} filename="extracted-links.txt" />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-950">
            <tr><th className="px-4 py-2.5">Resolved URL</th><th className="px-4 py-2.5">Anchor</th><th className="px-4 py-2.5">Type</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {links.map((l, i) => (
              <tr key={i}>
                <td className="break-all px-4 py-2.5 font-mono text-xs">{l.resolvedUrl}</td>
                <td className="px-4 py-2.5">{l.text || "(empty)"}</td>
                <td className="px-4 py-2.5">{l.isInternal ? "Internal" : "External"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
