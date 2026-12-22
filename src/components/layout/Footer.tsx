import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { categoriesConfig } from "@/config/categories.config";
import { getPopularTools } from "@/config/tools.config";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const popularTools = getPopularTools().slice(0, 6);

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Logo size={34} />
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Free, browser-based SEO tools by ToolVedika for meta tags,
              keywords, technical SEO, structured data, and HTML audits—no
              registration required.
            </p>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-200">
              {siteConfig.footerTagline}
            </p>
          </div>

          {/* Popular SEO Tools & Categories */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              SEO Tools
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={`/${tool.slug}/`}
                    className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              {categoriesConfig.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categories/${cat.slug}/`}
                    className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore ToolVedika */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Explore ToolVedika
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.exploreToolVedika.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Company &amp; Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about/"
                  className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                >
                  Contact Us
                </Link>
              </li>
              {siteConfig.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
