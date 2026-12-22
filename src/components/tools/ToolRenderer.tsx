"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { SeoCategoryId } from "@/config/categories.config";

const LoadingBox = () => (
  <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
    Loading tool workspace...
  </div>
);

const MetaToolsImpl = dynamic(
  () => import("./impl/MetaToolsImpl").then((m) => m.MetaToolsImpl),
  { loading: LoadingBox }
);
const KeywordToolsImpl = dynamic(
  () => import("./impl/KeywordToolsImpl").then((m) => m.KeywordToolsImpl),
  { loading: LoadingBox }
);
const TechnicalToolsImpl = dynamic(
  () => import("./impl/TechnicalToolsImpl").then((m) => m.TechnicalToolsImpl),
  { loading: LoadingBox }
);
const SchemaToolsImpl = dynamic(
  () => import("./impl/SchemaToolsImpl").then((m) => m.SchemaToolsImpl),
  { loading: LoadingBox }
);
const UtilityToolsImpl = dynamic(
  () => import("./impl/UtilityToolsImpl").then((m) => m.UtilityToolsImpl),
  { loading: LoadingBox }
);

export function ToolRenderer({
  slug,
  category,
}: {
  slug: string;
  category: SeoCategoryId;
}) {
  switch (category) {
    case "meta-tags-serp":
      return <MetaToolsImpl slug={slug} />;
    case "keyword-content-seo":
      return <KeywordToolsImpl slug={slug} />;
    case "technical-seo":
      return <TechnicalToolsImpl slug={slug} />;
    case "schema-structured-data":
      return <SchemaToolsImpl slug={slug} />;
    case "search-seo-utilities":
      return <UtilityToolsImpl slug={slug} />;
  }
}
