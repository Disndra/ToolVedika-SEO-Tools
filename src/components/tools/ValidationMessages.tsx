import React from "react";
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";

export interface ValidationMessage {
  level: "error" | "warning" | "info" | "success";
  message: string;
  line?: number;
}

export function ValidationMessages({
  messages,
}: {
  messages: ValidationMessage[];
}) {
  if (!messages.length) return null;

  return (
    <ul className="space-y-2" aria-label="Validation messages">
      {messages.map((item, idx) => {
        const styles =
          item.level === "error"
            ? "border-red-200 bg-red-50 text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
            : item.level === "warning"
            ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300"
            : item.level === "success"
            ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
            : "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300";

        const Icon =
          item.level === "error"
            ? AlertCircle
            : item.level === "warning"
            ? AlertTriangle
            : item.level === "success"
            ? CheckCircle2
            : Info;

        return (
          <li
            key={`${item.level}-${idx}`}
            className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm ${styles}`}
          >
            <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {typeof item.line === "number" && (
                <strong className="mr-1.5 font-semibold">Line {item.line}:</strong>
              )}
              {item.message}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
