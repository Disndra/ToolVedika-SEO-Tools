"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { categoriesConfig, type SeoCategoryId } from "@/config/categories.config";
import { seoToolsRegistry } from "@/config/tools.config";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ToolCard } from "@/components/tools/ToolCard";
import { getFavoriteToolSlugs, toggleFavoriteTool } from "@/lib/storage";

function AllToolsDirectoryInner() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQ);
  const [selectedCat, setSelectedCat] = useState<SeoCategoryId | "all">("all");
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  useEffect(() => {
    setFavorites(getFavoriteToolSlugs());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return seoToolsRegistry.filter((tool) => {
      if (selectedCat !== "all" && tool.category !== selectedCat) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCat]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <Breadcrumbs items={[{ label: "All SEO Tools" }]} />

      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          All SEO Tools ({seoToolsRegistry.length})
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
          Browse and filter every free browser-based SEO tool by name, keyword, or category.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter SEO tools..."
            aria-label="Filter SEO tools"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm dark:border-slate-800 dark:bg-slate-900"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCat("all")}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
              selectedCat === "all"
                ? "bg-blue-600 text-white"
                : "border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            All ({seoToolsRegistry.length})
          </button>
          {categoriesConfig.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCat(cat.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
                selectedCat === cat.id
                  ? "bg-blue-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {cat.navLabel}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          No SEO tools matched your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              isFavorite={favorites.includes(tool.slug)}
              onToggleFavorite={(slug) => setFavorites(toggleFavoriteTool(slug))}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function AllToolsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-slate-500">
          Loading SEO tools directory...
        </div>
      }
    >
      <AllToolsDirectoryInner />
    </Suspense>
  );
}
