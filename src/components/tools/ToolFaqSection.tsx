import React from "react";
import { ChevronDown } from "lucide-react";
import type { ToolFaq } from "@/config/tools.types";

export function ToolFaqSection({
  faqs,
  title = "Frequently Asked Questions",
}: {
  faqs: ToolFaq[];
  title?: string;
}) {
  if (!faqs.length) return null;

  return (
    <section aria-labelledby="tool-faq-heading" className="mt-12">
      <h2
        id="tool-faq-heading"
        className="text-xl font-bold text-slate-900 dark:text-white"
      >
        {title}
      </h2>
      <div className="mt-4 space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-2xl border border-slate-200 bg-white p-5 transition-colors open:shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-slate-900 sm:text-base [&::-webkit-details-marker]:hidden dark:text-white">
              <span>{faq.question}</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
