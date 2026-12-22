import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Important disclaimer regarding SEO tool outputs, heuristic audit scores, SERP previews, and search engine rankings on ToolVedika.",
  alternates: {
    canonical: "/disclaimer/",
  },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Disclaimer" }]} />

      <article className="space-y-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Disclaimer
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Applies to {siteConfig.domain}.
          </p>
        </header>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. No Ranking or Rich-Result Guarantees
          </h2>
          <p>
            Search engine rankings, crawl behavior, and rich-result appearance
            are determined solely by search engines such as Google and Bing.
            ToolVedika SEO Tools help you prepare clean technical markup and
            content, but cannot guarantee indexing, rankings, or rich snippets.
          </p>
        </section>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. Heuristic Scores &amp; Previews
          </h2>
          <p>
            The HTML SEO Audit score is a transparent ToolVedika heuristic based
            on local HTML checks—not a Google ranking score. Similarly, the SERP
            Preview estimates desktop and mobile snippet formatting; actual
            search snippets may differ.
          </p>
        </section>
      </article>
    </div>
  );
}
