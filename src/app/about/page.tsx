import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Zap } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ToolVedika SEO Tools—60 free, browser-based utilities for meta tags, keywords, technical SEO, structured data, and HTML audits.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: "About Us" }]} />

      <article className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            About ToolVedika SEO Tools
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Every Tool. One Place. Making everyday technical SEO, metadata, and
            content analysis tasks simpler—directly in your browser.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Our Focus
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            ToolVedika SEO Tools brings 60 focused utilities together under one
            consistent, distraction-free interface. Whether you are generating
            escaped meta tags, validating Schema.org JSON-LD, building an XML
            sitemap, or auditing HTML source code before launch, everything runs
            client-side without mandatory registration.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <Zap className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
              Client-Side Speed
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              HTML parsing, keyword analysis, and schema validation run locally in
              your browser for instant feedback.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
              Honest &amp; Transparent
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              We never fabricate domain authority, search volume, or guaranteed
              ranking promises.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <Layers className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <h3 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
              Part of ToolVedika
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Built alongside ToolVedika&apos;s Image, PDF, Developer,
              Calculator, Text, and Converter platforms.
            </p>
          </div>
        </section>

        <div className="pt-2">
          <Link
            href="/tools/"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <span>Browse All 60 SEO Tools</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </div>
  );
}
