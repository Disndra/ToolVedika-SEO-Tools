"use client";

import React, { useMemo, useState } from "react";
import { CodePreview } from "../CodePreview";
import { CopyButton, ResetButton } from "../ActionButtons";
import { HtmlSourceInput } from "../HtmlSourceInput";
import { ValidationMessages, type ValidationMessage } from "../ValidationMessages";
import {
  analyzeHtmlMetaTags,
  checkMetaLength,
  generateCanonicalOutput,
  generateDescriptionVariations,
  generateMetaRobotsOutput,
  generateMetaTagsHtml,
  generateOpenGraphHtml,
  generateTitleVariations,
  generateTwitterCardHtml,
} from "@/lib/seo/meta";
import { estimatePixelWidth } from "@/lib/seo/escape";

const SAMPLE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Free Online SEO Tools – Meta, Keywords &amp; Technical SEO | ToolVedika</title>
  <meta name="description" content="Improve your website's search engine optimization with free browser-based SEO tools. No registration required." />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="https://seo.toolvedika.com/" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Free Online SEO Tools | ToolVedika" />
  <meta property="og:description" content="Free browser-based SEO tools for meta tags, keywords, and technical SEO." />
  <meta property="og:url" content="https://seo.toolvedika.com/" />
  <meta property="og:image" content="https://seo.toolvedika.com/og-cover.png" />
  <meta name="twitter:card" content="summary_large_image" />
</head>
<body><h1>Free Online SEO Tools</h1></body>
</html>`;

export function MetaToolsImpl({ slug }: { slug: string }) {
  switch (slug) {
    case "meta-tag-generator":
      return <MetaTagGenerator />;
    case "meta-tag-analyzer":
      return <MetaTagAnalyzer />;
    case "meta-title-generator":
      return <MetaTitleGenerator />;
    case "meta-description-generator":
      return <MetaDescriptionGenerator />;
    case "meta-title-length-checker":
      return <MetaLengthChecker kind="title" />;
    case "meta-description-length-checker":
      return <MetaLengthChecker kind="description" />;
    case "serp-preview":
      return <SerpPreviewTool />;
    case "open-graph-generator":
      return <OpenGraphGenerator />;
    case "open-graph-analyzer":
      return <OpenGraphAnalyzer />;
    case "twitter-card-generator":
      return <TwitterCardGenerator />;
    case "canonical-tag-generator":
      return <CanonicalTagGenerator />;
    case "meta-robots-tag-generator":
      return <MetaRobotsTagGenerator />;
    default:
      return null;
  }
}

function MetaTagGenerator() {
  const [title, setTitle] = useState("Free Online SEO Tools | ToolVedika");
  const [description, setDescription] = useState(
    "Analyze meta tags, check keyword density, generate XML sitemaps, and validate Schema.org JSON-LD in your browser."
  );
  const [canonicalUrl, setCanonicalUrl] = useState("https://seo.toolvedika.com/");
  const [author, setAuthor] = useState("ToolVedika");
  const [language, setLanguage] = useState("en");
  const [robotsIndex, setRobotsIndex] = useState<"index" | "noindex">("index");
  const [robotsFollow, setRobotsFollow] = useState<"follow" | "nofollow">("follow");
  const [ogEnabled, setOgEnabled] = useState(true);
  const [ogType, setOgType] = useState("website");
  const [ogSiteName, setOgSiteName] = useState("ToolVedika");
  const [ogImage, setOgImage] = useState("https://seo.toolvedika.com/og-image.png");
  const [twitterEnabled, setTwitterEnabled] = useState(true);
  const [twitterCard, setTwitterCard] = useState<"summary" | "summary_large_image">(
    "summary_large_image"
  );
  const [twitterSite, setTwitterSite] = useState("@toolvedika");

  const output = useMemo(
    () =>
      generateMetaTagsHtml({
        title,
        description,
        canonicalUrl,
        author,
        language,
        robotsIndex,
        robotsFollow,
        ogEnabled,
        ogType,
        ogSiteName,
        ogImage,
        twitterEnabled,
        twitterCard,
        twitterSite,
      }),
    [
      title,
      description,
      canonicalUrl,
      author,
      language,
      robotsIndex,
      robotsFollow,
      ogEnabled,
      ogType,
      ogSiteName,
      ogImage,
      twitterEnabled,
      twitterCard,
      twitterSite,
    ]
  );

  const reset = () => {
    setTitle("");
    setDescription("");
    setCanonicalUrl("");
    setAuthor("");
    setLanguage("en");
    setRobotsIndex("index");
    setRobotsFollow("follow");
    setOgSiteName("");
    setOgImage("");
    setTwitterSite("");
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Page Title
            </label>
            <span className="text-xs text-slate-500">
              {title.length} chars (~{estimatePixelWidth(title, 20)}px)
            </span>
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter page title (recommended 30–60 chars)"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div className="md:col-span-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Meta Description
            </label>
            <span className="text-xs text-slate-500">
              {description.length} chars (~{estimatePixelWidth(description, 14)}px)
            </span>
          </div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            placeholder="Enter meta description (recommended 120–155 chars)"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Canonical URL
          </label>
          <input
            type="url"
            value={canonicalUrl}
            onChange={(e) => setCanonicalUrl(e.target.value)}
            placeholder="https://example.com/page/"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Author
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Language
            </label>
            <input
              type="text"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              placeholder="en"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Robots Index
            </label>
            <select
              value={robotsIndex}
              onChange={(e) => setRobotsIndex(e.target.value as "index" | "noindex")}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="index">index</option>
              <option value="noindex">noindex</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Robots Follow
            </label>
            <select
              value={robotsFollow}
              onChange={(e) => setRobotsFollow(e.target.value as "follow" | "nofollow")}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="follow">follow</option>
              <option value="nofollow">nofollow</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={ogEnabled}
              onChange={(e) => setOgEnabled(e.target.checked)}
              className="h-4 w-4 rounded accent-blue-600"
            />
            Include Open Graph
          </label>
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={twitterEnabled}
              onChange={(e) => setTwitterEnabled(e.target.checked)}
              className="h-4 w-4 rounded accent-blue-600"
            />
            Include Twitter Card
          </label>
        </div>

        {ogEnabled && (
          <>
            <div>
              <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                OG Image URL
              </label>
              <input
                type="url"
                value={ogImage}
                onChange={(e) => setOgImage(e.target.value)}
                placeholder="https://example.com/og.png"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  OG Type
                </label>
                <select
                  value={ogType}
                  onChange={(e) => setOgType(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                >
                  <option value="website">website</option>
                  <option value="article">article</option>
                  <option value="product">product</option>
                  <option value="profile">profile</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  OG Site Name
                </label>
                <input
                  type="text"
                  value={ogSiteName}
                  onChange={(e) => setOgSiteName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
            </div>
          </>
        )}

        {twitterEnabled && (
          <div className="grid grid-cols-2 gap-3 md:col-span-2">
            <div>
              <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Twitter Card Type
              </label>
              <select
                value={twitterCard}
                onChange={(e) =>
                  setTwitterCard(e.target.value as "summary" | "summary_large_image")
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="summary_large_image">summary_large_image</option>
                <option value="summary">summary</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Twitter @site
              </label>
              <input
                type="text"
                value={twitterSite}
                onChange={(e) => setTwitterSite(e.target.value)}
                placeholder="@handle"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <ResetButton onReset={reset} label="Clear All" />
      </div>

      <CodePreview
        title="Generated HTML Meta Tags"
        code={output}
        filename="meta-tags.html"
        mimeType="text/html;charset=utf-8"
      />
    </div>
  );
}

function MetaTagAnalyzer() {
  const [html, setHtml] = useState(SAMPLE_HTML);
  const [submitted, setSubmitted] = useState(SAMPLE_HTML);

  const result = useMemo(() => analyzeHtmlMetaTags(submitted), [submitted]);
  const validationMessages: ValidationMessage[] = result.warnings.map((w) => ({
    level: "warning",
    message: w,
  }));

  return (
    <div className="space-y-6">
      <HtmlSourceInput value={html} onChange={setHtml} />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSubmitted(html)}
          className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Analyze Meta Tags
        </button>
        <button
          type="button"
          onClick={() => {
            setHtml(SAMPLE_HTML);
            setSubmitted(SAMPLE_HTML);
          }}
          className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Load Sample HTML
        </button>
        <ResetButton
          onReset={() => {
            setHtml("");
            setSubmitted("");
          }}
          label="Clear"
        />
      </div>

      {submitted.trim() && (
        <div className="space-y-5">
          {validationMessages.length > 0 ? (
            <ValidationMessages messages={validationMessages} />
          ) : (
            <ValidationMessages
              messages={[{ level: "success", message: "Core meta tags are present and well-formed." }]}
            />
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              { label: "Title", value: result.title || "(missing)", extra: `${result.title.length} chars` },
              { label: "Meta Description", value: result.description || "(missing)", extra: `${result.description.length} chars` },
              { label: "Canonical URL", value: result.canonical || "(missing)" },
              { label: "Robots", value: result.robots || "(not set — defaults to index, follow)" },
              { label: "Viewport", value: result.viewport || "(missing)" },
              { label: "Language / Charset", value: `${result.language || "unset"} / ${result.charset || "unset"}` },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
                  <span>{item.label}</span>
                  {item.extra && <span>{item.extra}</span>}
                </div>
                <p className="mt-1 break-all text-sm font-medium text-slate-900 dark:text-slate-100">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {result.ogTags.length > 0 && (
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Open Graph Tags ({result.ogTags.length})
              </h3>
              <dl className="mt-3 divide-y divide-slate-100 text-sm dark:divide-slate-800">
                {result.ogTags.map((t, i) => (
                  <div key={`${t.property}-${i}`} className="grid grid-cols-1 gap-1 py-2 sm:grid-cols-3">
                    <dt className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {t.property}
                    </dt>
                    <dd className="break-all text-slate-700 sm:col-span-2 dark:text-slate-300">
                      {t.content}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function MetaTitleGenerator() {
  const [keyword, setKeyword] = useState("Technical SEO Audit");
  const [modifier, setModifier] = useState("2026 Checklist");
  const [brand, setBrand] = useState("ToolVedika");
  const [separator, setSeparator] = useState<"|" | "-" | ":">("|");
  const [tone, setTone] = useState<"informational" | "commercial" | "guide">("guide");

  const variations = useMemo(
    () => generateTitleVariations({ keyword, modifier, brand, separator, tone }),
    [keyword, modifier, brand, separator, tone]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className="text-sm font-semibold">Primary Keyword / Topic</label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Modifier / Year (optional)</label>
          <input
            type="text"
            value={modifier}
            onChange={(e) => setModifier(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Brand Name (optional)</label>
          <input
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Separator</label>
          <select
            value={separator}
            onChange={(e) => setSeparator(e.target.value as "|" | "-" | ":")}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="|">Pipe ( | )</option>
            <option value="-">Hyphen ( - )</option>
            <option value=":">Colon ( : )</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">Style</label>
          <select
            value={tone}
            onChange={(e) =>
              setTone(e.target.value as "informational" | "commercial" | "guide")
            }
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="guide">How-To / Guide</option>
            <option value="informational">Informational</option>
            <option value="commercial">Product / Landing Page</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Generated Title Variations
        </h3>
        {variations.map((v) => (
          <div
            key={v.title}
            className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-950/60"
          >
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{v.title}</p>
              <p className="mt-1 text-xs text-slate-500">
                {v.chars} characters &bull; ~{v.pixels}px{" "}
                <span
                  className={
                    v.pixels <= 580 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600"
                  }
                >
                  ({v.pixels <= 580 ? "Good fit" : "May truncate"})
                </span>
              </p>
            </div>
            <CopyButton text={v.title} />
          </div>
        ))}
      </div>
    </div>
  );
}

function MetaDescriptionGenerator() {
  const [topic, setTopic] = useState("XML Sitemap Validation");
  const [keyword, setKeyword] = useState("XML sitemap validator");
  const [benefit, setBenefit] = useState("instant syntax and duplicate URL checks");
  const [cta, setCta] = useState("Try it free now");
  const [pageType, setPageType] = useState<"article" | "tool" | "product" | "service">("tool");

  const variations = useMemo(
    () => generateDescriptionVariations({ topic, keyword, benefit, cta, pageType }),
    [topic, keyword, benefit, cta, pageType]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">Page Topic</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Primary Keyword</label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">Key Benefit</label>
          <input
            type="text"
            value={benefit}
            onChange={(e) => setBenefit(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-semibold">Call to Action</label>
            <input
              type="text"
              value={cta}
              onChange={(e) => setCta(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <div>
            <label className="text-sm font-semibold">Page Type</label>
            <select
              value={pageType}
              onChange={(e) =>
                setPageType(e.target.value as "article" | "tool" | "product" | "service")
              }
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="tool">Tool</option>
              <option value="article">Article</option>
              <option value="product">Product</option>
              <option value="service">Service</option>
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {variations.map((v) => (
          <div
            key={v.description}
            className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-950/60"
          >
            <div>
              <p className="text-sm text-slate-900 dark:text-slate-100">{v.description}</p>
              <p className="mt-1.5 text-xs text-slate-500">
                {v.chars} characters &bull; ~{v.pixels}px{" "}
                <span
                  className={
                    v.chars <= 160 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600"
                  }
                >
                  ({v.chars <= 160 ? "Optimal range" : "May truncate"})
                </span>
              </p>
            </div>
            <CopyButton text={v.description} />
          </div>
        ))}
      </div>
    </div>
  );
}

function MetaLengthChecker({ kind }: { kind: "title" | "description" }) {
  const defaultVal =
    kind === "title"
      ? "Free Online SEO Tools – Meta, Keywords & Technical SEO | ToolVedika\nHow to Build a Clean XML Sitemap"
      : "Improve your website's search engine optimization with free browser-based tools for meta tags, keywords, technical SEO, and structured data.";

  const [text, setText] = useState(defaultVal);

  const lines = useMemo(
    () =>
      text
        .split(/\n/)
        .map((l) => l.trim())
        .filter(Boolean)
        .map((line) => ({ line, ...checkMetaLength(line, kind) })),
    [text, kind]
  );

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold">
            Enter {kind === "title" ? "Meta Title(s)" : "Meta Description(s)"} (one per line for bulk check)
          </label>
          <ResetButton onReset={() => setText("")} label="Clear" />
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      <div className="space-y-3">
        {lines.map((item, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
          >
            <p className="text-sm font-medium text-slate-900 dark:text-white">{item.line}</p>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold">{item.chars} chars</span>
              <span>{item.words} words</span>
              <span>~{item.pixels}px</span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-semibold ${
                  item.status === "optimal"
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : item.status === "short"
                    ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                    : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                }`}
              >
                {item.note}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SerpPreviewTool() {
  const [title, setTitle] = useState(
    "Free Online SEO Tools – Meta, Keywords & Technical SEO | ToolVedika"
  );
  const [url, setUrl] = useState("https://seo.toolvedika.com/serp-preview/");
  const [description, setDescription] = useState(
    "Preview how your title, URL breadcrumb, and meta description may appear in desktop and mobile Google search results."
  );
  const [siteName, setSiteName] = useState("ToolVedika");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  const titlePx = estimatePixelWidth(title, 20);
  const descPx = estimatePixelWidth(description, 14);
  const maxTitlePx = device === "desktop" ? 580 : 520;
  const maxDescPx = device === "desktop" ? 920 : 680;

  let breadcrumb = url;
  try {
    const u = new URL(url);
    const parts = u.pathname.split("/").filter(Boolean);
    breadcrumb = `${u.origin}${parts.length ? " › " + parts.join(" › ") : ""}`;
  } catch {
    // keep raw
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <div className="flex justify-between text-xs text-slate-500">
            <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Title
            </label>
            <span>
              {title.length} chars &bull; ~{titlePx}px / {maxTitlePx}px
            </span>
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            URL
          </label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Site Name
          </label>
          <input
            type="text"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="flex items-end gap-2">
          <button
            type="button"
            onClick={() => setDevice("desktop")}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              device === "desktop"
                ? "bg-blue-600 text-white"
                : "border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            Desktop Preview
          </button>
          <button
            type="button"
            onClick={() => setDevice("mobile")}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${
              device === "mobile"
                ? "bg-blue-600 text-white"
                : "border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            Mobile Preview
          </button>
        </div>
        <div className="md:col-span-2">
          <div className="flex justify-between text-xs text-slate-500">
            <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Meta Description
            </label>
            <span>
              {description.length} chars &bull; ~{descPx}px / {maxDescPx}px
            </span>
          </div>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      {/* Live SERP Mock */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
        <div className={device === "mobile" ? "max-w-[360px]" : "max-w-[600px]"}>
          <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {(siteName || "T").charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0">
              <div className="truncate font-medium">{siteName || "Website"}</div>
              <div className="truncate text-[11px] text-slate-500">{breadcrumb}</div>
            </div>
          </div>
          <h3 className="mt-1.5 line-clamp-1 text-xl font-normal text-[#1a0dab] dark:text-blue-400">
            {title || "Page Title"}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm leading-snug text-[#4d5156] dark:text-slate-300">
            {description || "Meta description preview will appear here."}
          </p>
        </div>
        <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800">
          Note: Estimated preview only. Actual Google search appearance varies by query, device, and dynamic snippet generation.
        </p>
      </div>
    </div>
  );
}

function OpenGraphGenerator() {
  const [type, setType] = useState("website");
  const [title, setTitle] = useState("ToolVedika SEO Tools");
  const [description, setDescription] = useState("60 free browser-based SEO tools.");
  const [url, setUrl] = useState("https://seo.toolvedika.com/");
  const [siteName, setSiteName] = useState("ToolVedika");
  const [image, setImage] = useState("https://seo.toolvedika.com/og-cover.png");
  const [imageAlt, setImageAlt] = useState("ToolVedika SEO Tools preview");
  const [locale, setLocale] = useState("en_US");

  const code = useMemo(
    () => generateOpenGraphHtml({ type, title, description, url, siteName, image, imageAlt, locale }),
    [type, title, description, url, siteName, image, imageAlt, locale]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">og:type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="website">website</option>
            <option value="article">article</option>
            <option value="product">product</option>
            <option value="profile">profile</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">og:site_name</label>
          <input
            type="text"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold">og:title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold">og:description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">og:url</label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">og:locale</label>
          <input
            type="text"
            value={locale}
            onChange={(e) => setLocale(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">og:image</label>
          <input
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">og:image:alt</label>
          <input
            type="text"
            value={imageAlt}
            onChange={(e) => setImageAlt(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      <CodePreview title="Open Graph HTML Tags" code={code} filename="open-graph.html" />
    </div>
  );
}

function OpenGraphAnalyzer() {
  const [html, setHtml] = useState(SAMPLE_HTML);
  const parsed = useMemo(() => analyzeHtmlMetaTags(html), [html]);
  const ogMap = new Map(parsed.ogTags.map((t) => [t.property.toLowerCase(), t.content]));
  const required = ["og:title", "og:type", "og:image", "og:url"];
  const missing = required.filter((r) => !ogMap.get(r));

  return (
    <div className="space-y-6">
      <HtmlSourceInput value={html} onChange={setHtml} />
      {missing.length > 0 ? (
        <ValidationMessages
          messages={missing.map((m) => ({
            level: "warning",
            message: `Missing recommended Open Graph property: ${m}`,
          }))}
        />
      ) : (
        <ValidationMessages
          messages={[{ level: "success", message: "All 4 core Open Graph properties are present." }]}
        />
      )}

      <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
        <h3 className="text-sm font-bold">
          Extracted Social Tags ({parsed.ogTags.length + parsed.twitterTags.length})
        </h3>
        <div className="mt-3 space-y-2 text-sm">
          {parsed.ogTags.map((t, i) => (
            <div key={i} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
              <span className="w-40 shrink-0 font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                {t.property}
              </span>
              <span className="break-all text-slate-700 dark:text-slate-300">{t.content}</span>
            </div>
          ))}
          {parsed.twitterTags.map((t, i) => (
            <div key={i} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
              <span className="w-40 shrink-0 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {t.name}
              </span>
              <span className="break-all text-slate-700 dark:text-slate-300">{t.content}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TwitterCardGenerator() {
  const [card, setCard] = useState<"summary" | "summary_large_image">("summary_large_image");
  const [title, setTitle] = useState("Free Online SEO Tools | ToolVedika");
  const [description, setDescription] = useState("60 client-side SEO tools for meta, keywords, technical SEO, and schema.");
  const [image, setImage] = useState("https://seo.toolvedika.com/og-cover.png");
  const [imageAlt, setImageAlt] = useState("ToolVedika SEO Tools");
  const [site, setSite] = useState("@toolvedika");
  const [creator, setCreator] = useState("");

  const code = useMemo(
    () => generateTwitterCardHtml({ card, title, description, image, imageAlt, site, creator }),
    [card, title, description, image, imageAlt, site, creator]
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-semibold">Card Type</label>
          <select
            value={card}
            onChange={(e) => setCard(e.target.value as "summary" | "summary_large_image")}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="summary_large_image">summary_large_image</option>
            <option value="summary">summary</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">twitter:site (@handle)</label>
          <input
            type="text"
            value={site}
            onChange={(e) => setSite(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">twitter:title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">twitter:creator (optional)</label>
          <input
            type="text"
            value={creator}
            onChange={(e) => setCreator(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-semibold">twitter:description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">twitter:image</label>
          <input
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <div>
          <label className="text-sm font-semibold">twitter:image:alt</label>
          <input
            type="text"
            value={imageAlt}
            onChange={(e) => setImageAlt(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      <CodePreview title="Twitter Card HTML Tags" code={code} filename="twitter-card.html" />
    </div>
  );
}

function CanonicalTagGenerator() {
  const [url, setUrl] = useState("https://seo.toolvedika.com/Meta-Tag-Generator?utm_source=test");
  const [stripQuery, setStripQuery] = useState(true);
  const [forceTrailingSlash, setForceTrailingSlash] = useState(true);
  const [lowercasePath, setLowercasePath] = useState(true);

  const res = useMemo(
    () => generateCanonicalOutput({ url, stripQuery, forceTrailingSlash, lowercasePath }),
    [url, stripQuery, forceTrailingSlash, lowercasePath]
  );

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm font-semibold">Target URL</label>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </div>

      <div className="flex flex-wrap gap-5 text-sm">
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={stripQuery}
            onChange={(e) => setStripQuery(e.target.checked)}
            className="h-4 w-4 accent-blue-600"
          />
          Strip query parameters
        </label>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={forceTrailingSlash}
            onChange={(e) => setForceTrailingSlash(e.target.checked)}
            className="h-4 w-4 accent-blue-600"
          />
          Ensure trailing slash
        </label>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={lowercasePath}
            onChange={(e) => setLowercasePath(e.target.checked)}
            className="h-4 w-4 accent-blue-600"
          />
          Lowercase path
        </label>
      </div>

      {res.error ? (
        <ValidationMessages messages={[{ level: "error", message: res.error }]} />
      ) : (
        <CodePreview
          title="Canonical HTML Tag & HTTP Link Header"
          code={`${res.htmlTag}\n\n# HTTP Header (for PDFs / non-HTML files):\n${res.httpHeader}`}
        />
      )}
    </div>
  );
}

function MetaRobotsTagGenerator() {
  const [botName, setBotName] = useState("robots");
  const [index, setIndex] = useState<"index" | "noindex">("index");
  const [follow, setFollow] = useState<"follow" | "nofollow">("follow");
  const [noarchive, setNoarchive] = useState(false);
  const [nosnippet, setNosnippet] = useState(false);
  const [noimageindex, setNoimageindex] = useState(false);
  const [maxSnippet, setMaxSnippet] = useState("");
  const [maxImagePreview, setMaxImagePreview] = useState<"" | "none" | "standard" | "large">(
    "large"
  );

  const out = useMemo(
    () =>
      generateMetaRobotsOutput({
        botName,
        index,
        follow,
        noarchive,
        nosnippet,
        noimageindex,
        maxSnippet,
        maxImagePreview,
      }),
    [botName, index, follow, noarchive, nosnippet, noimageindex, maxSnippet, maxImagePreview]
  );

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="text-sm font-semibold">Target Crawler</label>
          <select
            value={botName}
            onChange={(e) => setBotName(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="robots">All Crawlers (robots)</option>
            <option value="googlebot">Googlebot</option>
            <option value="bingbot">Bingbot</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">Indexing</label>
          <select
            value={index}
            onChange={(e) => setIndex(e.target.value as "index" | "noindex")}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="index">index</option>
            <option value="noindex">noindex</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">Link Following</label>
          <select
            value={follow}
            onChange={(e) => setFollow(e.target.value as "follow" | "nofollow")}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="follow">follow</option>
            <option value="nofollow">nofollow</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">max-image-preview</label>
          <select
            value={maxImagePreview}
            onChange={(e) =>
              setMaxImagePreview(e.target.value as "" | "none" | "standard" | "large")
            }
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="">Default</option>
            <option value="large">large</option>
            <option value="standard">standard</option>
            <option value="none">none</option>
          </select>
        </div>
        <div>
          <label className="text-sm font-semibold">max-snippet (chars, -1 unlimited)</label>
          <input
            type="text"
            value={maxSnippet}
            onChange={(e) => setMaxSnippet(e.target.value)}
            placeholder="e.g., 160 or -1"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-5 text-sm">
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={noarchive}
            onChange={(e) => setNoarchive(e.target.checked)}
            className="h-4 w-4 accent-blue-600"
          />
          noarchive
        </label>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={nosnippet}
            onChange={(e) => setNosnippet(e.target.checked)}
            className="h-4 w-4 accent-blue-600"
          />
          nosnippet
        </label>
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={noimageindex}
            onChange={(e) => setNoimageindex(e.target.checked)}
            className="h-4 w-4 accent-blue-600"
          />
          noimageindex
        </label>
      </div>

      <CodePreview
        title="Meta Robots Tag & X-Robots-Tag Header"
        code={`${out.htmlTag}\n\n# HTTP Header:\n${out.httpHeader}`}
      />
    </div>
  );
}
