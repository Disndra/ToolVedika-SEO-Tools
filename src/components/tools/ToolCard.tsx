"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import type { SeoToolDefinition } from "@/config/tools.types";
import { getCategoryById } from "@/config/categories.config";
import { ToolIcon } from "@/components/ui/IconMap";

interface ToolCardProps {
  tool: SeoToolDefinition;
  isFavorite?: boolean;
  onToggleFavorite?: (slug: string) => void;
}

export function ToolCard({
  tool,
  isFavorite = false,
  onToggleFavorite,
}: ToolCardProps) {
  const category = getCategoryById(tool.category);

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-blue-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-700">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-950/60 dark:text-blue-400">
            <ToolIcon name={tool.icon} className="h-5 w-5" />
          </span>

          {onToggleFavorite && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleFavorite(tool.slug);
              }}
              aria-label={
                isFavorite
                  ? `Remove ${tool.name} from favorites`
                  : `Add ${tool.name} to favorites`
              }
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-amber-500 dark:hover:bg-slate-800"
            >
              <Star
                className={`h-4 w-4 ${
                  isFavorite ? "fill-amber-400 text-amber-400" : ""
                }`}
              />
            </button>
          )}
        </div>

        <Link href={`/${tool.slug}/`} className="mt-4 block">
          <h3 className="text-base font-semibold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
            {tool.name}
          </h3>
        </Link>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {tool.description}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
        <span className="font-medium text-slate-500 dark:text-slate-400">
          {category.name}
        </span>
        <Link
          href={`/${tool.slug}/`}
          className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline dark:text-blue-400"
        >
          <span>Open</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
