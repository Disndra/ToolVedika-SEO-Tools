import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SeoToolDefinition } from "@/config/tools.types";
import { ToolIcon } from "@/components/ui/IconMap";

export function RelatedToolsSection({ tools }: { tools: SeoToolDefinition[] }) {
  if (!tools.length) return null;

  return (
    <section aria-labelledby="related-tools-heading" className="mt-12">
      <h2
        id="related-tools-heading"
        className="text-xl font-bold text-slate-900 dark:text-white"
      >
        Related SEO Tools
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <Link
            key={tool.id}
            href={`/${tool.slug}/`}
            className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-blue-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
              <ToolIcon name={tool.icon} className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {tool.name}
                </h3>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-blue-600"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                {tool.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
