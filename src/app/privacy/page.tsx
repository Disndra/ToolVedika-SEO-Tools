import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the ToolVedika SEO Tools Privacy Policy covering client-side processing, local storage, Google Analytics, and Google AdSense.",
  alternates: {
    canonical: "/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

      <article className="space-y-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Applies to {siteConfig.domain} ({siteConfig.name}).
          </p>
        </header>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. Client-Side Processing
          </h2>
          <p>
            All SEO generators, validators, keyword analyzers, and HTML audit
            tools on {siteConfig.domain} run locally in your web browser. We do
            not upload, store, or collect the HTML source code, XML sitemaps,
            robots.txt files, URLs, or article content you paste into these tools.
          </p>
        </section>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. Local Storage
          </h2>
          <p>
            Your browser&apos;s localStorage is used solely to remember your
            light/dark theme preference, recently used SEO tools, saved
            favourite tools, and optional SEO checklist progress. You can clear
            this data at any time in your browser settings.
          </p>
        </section>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            3. Google AdSense &amp; Analytics
          </h2>
          <p>
            ToolVedika uses Google Tag Manager / Analytics to understand
            aggregate page and tool usage without collecting user-entered
            content. Where enabled, Google AdSense may use cookies to serve ads
            based on your visits to this and other websites, subject to your
            consent preferences.
          </p>
        </section>
      </article>
    </div>
  );
}
