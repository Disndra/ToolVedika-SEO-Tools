import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact ToolVedika SEO Tools to report an issue, suggest a new SEO utility, or ask questions about privacy and advertising.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  const email = siteConfig.contact.email.trim();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: "Contact Us" }]} />

      <article className="space-y-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 dark:border-slate-800 dark:bg-slate-900">
        <header className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Contact Us
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
            Have feedback on an SEO tool, spotted a bug, or want to suggest an
            improvement?
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60">
            <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
              Direct Email
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {email ? (
                <a href={`mailto:${email}`} className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
                  {email}
                </a>
              ) : (
                "Visit toolvedika.com/contact/ for current support contact channels."
              )}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/60">
            <MessageSquare className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <h2 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
              Main ToolVedika Hub
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Explore all ToolVedika utilities at{" "}
              <a
                href="https://toolvedika.com/contact/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                toolvedika.com/contact
              </a>
              .
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          See also our{" "}
          <Link href="/privacy/" className="underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/disclaimer/" className="underline">
            Disclaimer
          </Link>
          .
        </p>
      </article>
    </div>
  );
}
