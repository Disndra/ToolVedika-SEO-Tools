import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions for using ToolVedika SEO Tools at seo.toolvedika.com.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />

      <article className="space-y-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Applies to {siteConfig.domain}.
          </p>
        </header>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            1. Acceptable Use
          </h2>
          <p>
            ToolVedika SEO Tools are provided free of charge for lawful
            website optimization, technical auditing, and educational use. You
            agree not to misuse the platform or attempt to disrupt its static
            hosting infrastructure.
          </p>
        </section>

        <section className="space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            2. No Warranty
          </h2>
          <p>
            All tools and outputs are provided &ldquo;as is&rdquo; without
            warranties of any kind. Always verify generated `robots.txt` rules,
            `sitemap.xml` files, `.htaccess` / Nginx redirects, and Schema.org
            JSON-LD in staging before deploying to production.
          </p>
        </section>
      </article>
    </div>
  );
}
