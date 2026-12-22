"use client";

import React, { useRef, useState } from "react";
import { Globe, Info, Upload } from "lucide-react";

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

interface HtmlSourceInputProps {
  value: string;
  onChange: (val: string) => void;
  label?: string;
  placeholder?: string;
  accept?: string;
  allowUrlFetch?: boolean;
  rows?: number;
}

export function HtmlSourceInput({
  value,
  onChange,
  label = "HTML Source Code",
  placeholder = "Paste HTML source code here...",
  accept = ".html,.htm,.txt,.xml",
  allowUrlFetch = true,
  rows = 10,
}: HtmlSourceInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [urlInput, setUrlInput] = useState("");
  const [fetchStatus, setFetchStatus] = useState<{
    type: "error" | "info";
    message: string;
  } | null>(null);
  const [fetching, setFetching] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFetchStatus(null);

    if (file.size > MAX_FILE_BYTES) {
      setFetchStatus({
        type: "error",
        message: "File exceeds the 5 MB client-side limit. Please upload a smaller file.",
      });
      e.target.value = "";
      return;
    }

    const allowedExt = accept
      .split(",")
      .map((ext) => ext.trim().toLowerCase())
      .filter(Boolean);
    const fileNameLower = file.name.toLowerCase();
    if (
      allowedExt.length > 0 &&
      !allowedExt.some((ext) => fileNameLower.endsWith(ext))
    ) {
      setFetchStatus({
        type: "error",
        message: `Unsupported file type. Allowed extensions: ${accept}`,
      });
      e.target.value = "";
      return;
    }

    const text = await file.text();
    onChange(text);
    e.target.value = "";
  };

  const handleFetchUrl = async () => {
    const raw = urlInput.trim();
    if (!raw) return;
    setFetchStatus(null);

    let parsed: URL;
    try {
      parsed = new URL(raw);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        throw new Error("Invalid protocol");
      }
    } catch {
      setFetchStatus({
        type: "error",
        message: "Enter a valid http:// or https:// URL.",
      });
      return;
    }

    setFetching(true);
    try {
      const response = await fetch(parsed.toString(), {
        method: "GET",
        mode: "cors",
      });
      if (!response.ok) {
        setFetchStatus({
          type: "error",
          message: `Server responded with HTTP ${response.status}. Paste the HTML source manually below.`,
        });
        return;
      }
      const text = await response.text();
      onChange(text);
      setFetchStatus({
        type: "info",
        message: "Fetched source directly via browser CORS.",
      });
    } catch {
      setFetchStatus({
        type: "error",
        message:
          "Direct browser fetch was blocked by the target website's CORS policy (standard browser security). To inspect any webpage: open it in a new tab, press Ctrl+U (or Cmd+Option+U on Mac) to View Page Source, copy all (Ctrl+A, Ctrl+C), and paste it below—or save the page and upload the HTML file.",
      });
    } finally {
      setFetching(false);
    }
  };

  return (
    <div className="space-y-3">
      {allowUrlFetch && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Globe
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Optional: Fetch CORS-enabled URL (https://...)"
                aria-label="Optional URL to fetch"
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <button
              type="button"
              onClick={handleFetchUrl}
              disabled={fetching || !urlInput.trim()}
              className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {fetching ? "Fetching..." : "Fetch URL"}
            </button>
          </div>
          <p className="mt-1.5 flex items-start gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Runs 100% in your browser. External URLs only load if the target
              server allows CORS; otherwise paste View Source (Ctrl+U) or
              upload an HTML file.
            </span>
          </p>
        </div>
      )}

      {fetchStatus && (
        <div
          className={`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
            fetchStatus.type === "error"
              ? "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
              : "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200"
          }`}
        >
          {fetchStatus.message}
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        <label className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          {label}
        </label>
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Upload file</span>
          </button>
        </div>
      </div>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder={placeholder}
        spellCheck={false}
        className="w-full rounded-xl border border-slate-200 bg-white p-3.5 font-mono text-xs leading-relaxed text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
      />
    </div>
  );
}
