"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Gauge,
  Globe,
  History,
  Search,
  Shield,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { categoriesConfig } from "@/config/categories.config";
import {
  getPopularTools,
  getToolBySlug,
  getToolsByCategory,
  seoToolsRegistry,
  type SeoToolDefinition,
} from "@/config/tools.config";
import { ToolIcon } from "@/components/ui/IconMap";
import { ToolCard } from "@/components/tools/ToolCard";
import { AdBanner } from "@/components/ads/AdBanner";
import {
  getFavoriteToolSlugs,
  getRecentToolSlugs,
  toggleFavoriteTool,
} from "@/lib/storage";

const popularSuggestions = [
  "Meta Tag Generator",
  "SERP Preview",
  "Keyword Density",
  "Robots.txt",
  "XML Sitemap",
  "FAQ Schema",
  "HTML SEO Audit",
];

const homeFaqs = [
  {
    question: "Are ToolVedika SEO tools free to use?",
    answer:
      "Yes. All 60 SEO tools on seo.toolvedika.com are free to use in your browser without mandatory registration or paid subscriptions.",
  },
  {
    question: "Is my HTML source code or content uploaded to a server?",
    answer:
      "No. Meta tag analysis, keyword density checks, XML sitemap generation, JSON-LD validation, and HTML SEO audits run locally in your web browser.",
  },
  {
    question: "Why do some external URLs fail direct browser fetching?",
    answer:
      "Web browsers block cross-origin requests unless the target website explicitly permits CORS. When blocked, simply view page source (Ctrl+U), copy the HTML, or upload a saved .html file.",
  },
  {
    question: "Do keyword generators or audits provide live Google search volume or rankings?",
    answer:
      "No. Keyword combination tools use deterministic local text processing, and the HTML SEO Audit computes a transparent ToolVedika heuristic score from 15 local HTML checks—not live Google ranking or search volume data.",
  },
];

export function HomeClient() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);
  const [favoriteSlugs, setFavoriteSlugs] = useState<string[]>([]);

  useEffect(() => {
    setRecentSlugs(getRecentToolSlugs());
    setFavoriteSlugs(getFavoriteToolSlugs());
  }, []);

  const handleToggleFavorite = (slug: string) => {
    setFavoriteSlugs(toggleFavoriteTool(slug));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/tools/?q=${encodeURIComponent(q)}` : "/tools/");
  };

  const popularTools = getPopularTools();
  const recentTools = recentSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is SeoToolDefinition => Boolean(t));
  const favoriteTools = favoriteSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is SeoToolDefinition => Boolean(t));

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-14 sm:py-20 lg:py-24 dark:border-slate-800 dark:bg-slate-950">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full stroke-slate-200/70 [mask-image:radial-gradient(60%_60%_at_50%_20%,white,transparent)] dark:stroke-slate-800/50"
        >
          <defs>
            <pattern id="seo-hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#seo-hero-grid)" />
        </svg>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{seoToolsRegistry.length} Browser-Based SEO Utilities</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Free Online SEO Tools
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Improve your website&apos;s search engine optimization with free
            tools for meta tags, keywords, technical SEO, structured data and
            content analysis. No registration required.
          </p>

          <form
            onSubmit={handleSearch}
            role="search"
            aria-label="Search SEO tools"
            className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 60 SEO tools (e.g., Meta Tag, Sitemap, Schema, UTM)..."
                aria-label="Search SEO tools"
                className="h-13 w-full rounded-2xl border border-slate-300 bg-white pl-12 pr-4 text-base text-slate-900 shadow-sm placeholder-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-blue-400"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              <span>Search</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
            <span className="font-medium text-slate-500 dark:text-slate-400">
              Popular:
            </span>
            {popularSuggestions.map((term) => (
              <Link
                key={term}
                href={`/tools/?q=${encodeURIComponent(term)}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-700 dark:hover:text-blue-300"
              >
                {term}
              </Link>
            ))}
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-2.5 sm:grid-cols-5">
            {categoriesConfig.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}/`}
                className="group flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 text-center transition-all hover:border-blue-300 hover:bg-white hover:shadow-xs dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-700 dark:hover:bg-slate-900"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-950/60 dark:text-blue-400">
                  <ToolIcon name={cat.icon} className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdBanner placement="heroBelow" variant="responsive" />

        {/* Favourite Tools (LocalStorage) */}
        {favoriteTools.length > 0 && (
          <section aria-labelledby="favorites-heading" className="py-10">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <h2 id="favorites-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
                Your Saved SEO Tools
              </h2>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {favoriteTools.map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  isFavorite={true}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          </section>
        )}

        {/* Recently Used Tools */}
        {recentTools.length > 0 && (
          <section aria-labelledby="recent-heading" className="py-10">
            <div className="flex items-center gap-2">
              <History className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <h2 id="recent-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
                Recently Used Tools
              </h2>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {recentTools.slice(0, 4).map((tool) => (
                <ToolCard
                  key={tool.id}
                  tool={tool}
                  isFavorite={favoriteSlugs.includes(tool.slug)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          </section>
        )}

        {/* Popular SEO Tools */}
        <section aria-labelledby="popular-heading" className="py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="popular-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                Popular SEO Tools
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Frequently used generators, validators, and HTML analyzers.
              </p>
            </div>
            <Link
              href="/tools/"
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              <span>View all 60 tools</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {popularTools.map((tool) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                isFavorite={favoriteSlugs.includes(tool.slug)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        </section>

        {/* Category-Based Tool Listings */}
        <section aria-labelledby="categories-directory-heading" className="space-y-14 py-8">
          <h2 id="categories-directory-heading" className="sr-only">
            SEO Tools by Category
          </h2>
          {categoriesConfig.map((cat) => {
            const catTools = getToolsByCategory(cat.id);
            return (
              <div key={cat.id} id={cat.slug}>
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                      <ToolIcon name={cat.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                        {cat.name} ({catTools.length})
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {cat.shortDescription}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/categories/${cat.slug}/`}
                    className="text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Category page &rarr;
                  </Link>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {catTools.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      isFavorite={favoriteSlugs.includes(tool.slug)}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        <AdBanner placement="midContent" variant="responsive" />

        {/* SEO Benefits */}
        <section aria-labelledby="benefits-heading" className="py-14">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="benefits-heading" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Why Use ToolVedika SEO Tools?
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Built for technical SEOs, content writers, and web developers who want accurate, fast, and private utilities.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Cpu, title: "100% Client-Side Processing", desc: "Analyze HTML, validate JSON-LD, and generate XML sitemaps locally in your browser." },
              { icon: Shield, title: "Privacy-First Design", desc: "Your unpublished drafts, HTML source code, and URLs are never uploaded or stored." },
              { icon: Gauge, title: "Fast Static Architecture", desc: "Pre-rendered static pages keep tool load times snappy on desktop and mobile." },
              { icon: CheckCircle2, title: "Standards-Compliant Output", desc: "Properly escaped HTML, XML, and Schema.org JSON-LD without bloated markup." },
              { icon: Zap, title: "No Account Required", desc: "Open any of the 60 tools immediately with zero login walls or usage caps." },
              { icon: Globe, title: "Transparent Metrics", desc: "No fabricated domain scores, search volumes, or guaranteed ranking claims." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* How SEO Tools Work */}
        <section aria-labelledby="how-it-works-heading" className="py-10">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 id="how-it-works-heading" className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                  How SEO Tools Work
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Three fast steps—all processed locally in your browser.
                </p>
              </div>
            </div>
            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  step: "1",
                  title: "Paste, Upload, or Configure",
                  desc: "Enter form fields for generators, or paste HTML, XML, or robots.txt source code (or upload a file) for analyzers and validators.",
                },
                {
                  step: "2",
                  title: "Instant Local Validation",
                  desc: "Deterministic JavaScript parsers inspect tags, headings, links, n-grams, and Schema.org JSON-LD directly in your browser.",
                },
                {
                  step: "3",
                  title: "Copy or Download Output",
                  desc: "Copy escaped HTML, JSON-LD scripts, or download robots.txt and sitemap.xml ready for production deployment.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* FAQ Section */}
      <section
        aria-labelledby="home-faq-heading"
        className="mt-10 border-t border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/40"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 id="home-faq-heading" className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
              Clear answers about browser-based processing, URL fetching, and SEO metrics.
            </p>
          </div>
          <div className="mt-8 space-y-3">
            {homeFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition-colors open:bg-white open:shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:open:bg-slate-900"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-slate-900 [&::-webkit-details-marker]:hidden dark:text-white">
                  <span>{faq.question}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
