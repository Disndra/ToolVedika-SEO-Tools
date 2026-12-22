"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import { categoriesConfig, type SeoCategoryId } from "@/config/categories.config";
import { getToolsByCategory, getToolBySlug } from "@/config/tools.config";
import { Logo } from "@/components/ui/Logo";
import { ToolIcon } from "@/components/ui/IconMap";
import { useTheme } from "@/components/ui/ThemeProvider";
import { GlobalSearchModal } from "@/components/search/GlobalSearchModal";

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<SeoCategoryId | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const currentSlug = pathname?.replace(/^\/+|\/+$/g, "") || "";
  const activeTool = currentSlug ? getToolBySlug(currentSlug) : undefined;

  const isCategoryActive = (catId: SeoCategoryId) => {
    if (pathname?.startsWith(`/categories/${catId}`)) return true;
    return activeTool?.category === catId;
  };

  const isHomeActive = pathname === "/";
  const isAllToolsActive = pathname?.startsWith("/tools");

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:h-[68px] sm:gap-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="ToolVedika SEO Tools Home"
            className="shrink-0 rounded-lg focus-visible:outline-2"
          >
            <Logo size={44} />
          </Link>

          {/* Desktop Navigation — SEO-specific menus only */}
          <nav
            ref={navRef}
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
          >
            <Link
              href="/"
              className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-[13px] font-medium transition-colors xl:px-2.5 xl:py-2 xl:text-sm ${
                isHomeActive
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
            >
              Home
            </Link>

            <Link
              href="/tools/"
              className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-[13px] font-medium transition-colors xl:px-2.5 xl:py-2 xl:text-sm ${
                isAllToolsActive
                  ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
            >
              All SEO Tools
            </Link>

            {categoriesConfig.map((cat, idx) => {
              const isOpen = openDropdown === cat.id;
              const active = isCategoryActive(cat.id);
              const catTools = getToolsByCategory(cat.id);
              const alignRight = idx >= 3;

              return (
                <div key={cat.id} className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === cat.id ? null : cat.id))
                    }
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-[13px] font-medium transition-colors xl:px-2.5 xl:py-2 xl:text-sm ${
                      active
                        ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
                        : "text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                    }`}
                  >
                    <span>{cat.navLabel}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      className={`absolute mt-2 w-[520px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-800 dark:bg-slate-900 ${
                        alignRight ? "right-0" : "left-0"
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {cat.name} ({catTools.length})
                        </span>
                        <Link
                          href={`/categories/${cat.slug}/`}
                          className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
                        >
                          View category &rarr;
                        </Link>
                      </div>
                      <div className="grid max-h-[60vh] grid-cols-2 gap-1 overflow-y-auto">
                        {catTools.map((tool) => (
                          <Link
                            key={tool.id}
                            href={`/${tool.slug}/`}
                            className={`flex items-center gap-2.5 rounded-xl p-2 transition-colors ${
                              currentSlug === tool.slug
                                ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                                : "hover:bg-slate-50 dark:hover:bg-slate-800/80"
                            }`}
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                              <ToolIcon name={tool.icon} className="h-3.5 w-3.5" />
                            </span>
                            <span className="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                              {tool.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open global SEO tool search"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 sm:h-10 sm:w-auto sm:gap-2 sm:px-3 sm:text-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800"
            >
              <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span className="hidden 2xl:inline">Search SEO tools...</span>
              <span className="hidden sm:inline 2xl:hidden">Search</span>
              <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-500 xl:inline-block dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 sm:h-10 sm:w-10 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 sm:h-10 sm:w-10 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="max-h-[80vh] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-slate-800 dark:bg-slate-950">
            <nav aria-label="Mobile navigation" className="space-y-1">
              <Link
                href="/"
                className={`block rounded-xl px-3 py-2.5 text-base font-medium ${
                  isHomeActive
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
                }`}
              >
                Home
              </Link>
              <Link
                href="/tools/"
                className={`block rounded-xl px-3 py-2.5 text-base font-medium ${
                  isAllToolsActive
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900"
                }`}
              >
                All SEO Tools
              </Link>
            </nav>

            <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                SEO Categories
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {categoriesConfig.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/categories/${cat.slug}/`}
                    className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-sm font-medium ${
                      isCategoryActive(cat.id)
                        ? "border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300"
                        : "border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-300"
                    }`}
                  >
                    <ToolIcon
                      name={cat.icon}
                      className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400"
                    />
                    <span className="truncate">{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}
