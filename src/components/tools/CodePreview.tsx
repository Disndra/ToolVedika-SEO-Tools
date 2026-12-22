"use client";

import React from "react";
import { CopyButton, DownloadButton } from "./ActionButtons";

interface CodePreviewProps {
  title?: string;
  code: string;
  filename?: string;
  mimeType?: string;
  maxHeightClass?: string;
  extraActions?: React.ReactNode;
}

export function CodePreview({
  title = "Generated Output",
  code,
  filename,
  mimeType = "text/plain;charset=utf-8",
  maxHeightClass = "max-h-[420px]",
  extraActions,
}: CodePreviewProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-slate-100 dark:border-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
          {title}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {extraActions}
          <CopyButton
            text={code}
            className="!border-slate-700 !bg-slate-800 !text-slate-100 hover:!bg-slate-700"
          />
          {filename && (
            <DownloadButton
              content={code}
              filename={filename}
              mimeType={mimeType}
              className="!border-slate-700 !bg-slate-800 !text-slate-100 hover:!bg-slate-700"
            />
          )}
        </div>
      </div>
      <pre
        className={`overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-100 sm:text-sm ${maxHeightClass}`}
      >
        <code>{code || "// Output will appear here"}</code>
      </pre>
    </div>
  );
}
