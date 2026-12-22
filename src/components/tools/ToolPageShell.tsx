"use client";

import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import type { SeoToolDefinition } from "@/config/tools.types";
import { getCategoryById } from "@/config/categories.config";
import { getRelatedTools } from "@/config/tools.config";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolIcon } from "@/components/ui/IconMap";
import { AdBanner } from "@/components/ads/AdBanner";
import { RelatedToolsSection } from "./RelatedToolsSection";
import {
  getFavoriteToolSlugs,
  recordRecentTool,
  toggleFavoriteTool,
} from "@/lib/storage";
import { trackEvent } from "@/lib/analytics";

interface ToolPageShellProps {
  tool: SeoToolDefinition;
  children: React.ReactNode;
}

export function ToolPageShell({ tool, children }: ToolPageShellProps) {
  const category = getCategoryById(tool.category);
  const relatedTools = getRelatedTools(tool);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    recordRecentTool(tool.slug);
    setIsFavorite(getFavoriteToolSlugs().includes(tool.slug));
    trackEvent("tool_opened", {
      tool_name: tool.slug,
      tool_category: tool.category,
    });
  }, [tool.slug, tool.category]);

  const handleToggleFav = () => {
    const updated = toggleFavoriteTool(tool.slug);
    setIsFavorite(updated.includes(tool.slug));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <Breadcrumbs
        items={[
          { label: category.name, href: `/categories/${category.slug}/` },
          { label: tool.name },
        ]}
      />

      {/* Tool Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
            <ToolIcon name={tool.icon} className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {tool.name}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {tool.description}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleToggleFav}
          className={`inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
            isFavorite
              ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          }`}
        >
          <Star
            className={`h-4 w-4 ${
              isFavorite ? "fill-amber-400 text-amber-500" : ""
            }`}
          />
          <span>{isFavorite ? "Saved" : "Save Tool"}</span>
        </button>
      </div>

      {/* Main Tool Workspace */}
      <section
        aria-label={`${tool.name} workspace`}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        {children}
      </section>

      <AdBanner placement="midContent" variant="responsive" className="my-8" />

      <RelatedToolsSection tools={relatedTools} />
    </div>
  );
}
