"use client";

const RECENT_KEY = "toolvedika-seo-recent-tools";
const FAV_KEY = "toolvedika-seo-favorite-tools";
const MAX_RECENT = 8;

export function getRecentToolSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function recordRecentTool(slug: string): string[] {
  if (typeof window === "undefined") return [];
  const current = getRecentToolSlugs().filter((s) => s !== slug);
  const next = [slug, ...current].slice(0, MAX_RECENT);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function getFavoriteToolSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FAV_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function toggleFavoriteTool(slug: string): string[] {
  if (typeof window === "undefined") return [];
  const current = getFavoriteToolSlugs();
  const exists = current.includes(slug);
  const next = exists ? current.filter((s) => s !== slug) : [slug, ...current];
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}
