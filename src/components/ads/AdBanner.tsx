"use client";

import React, { useEffect, useRef } from "react";
import { adsConfig, getAdSlotId, type AdPlacement } from "@/config/ads.config";

export type AdVariant =
  | "responsive"
  | "horizontal"
  | "in-content"
  | "sidebar"
  | "mobile";

interface AdBannerProps {
  placement: AdPlacement;
  variant?: AdVariant;
  className?: string;
}

const variantClasses: Record<AdVariant, { container: string; format: string }> =
  {
    responsive: {
      container: "min-h-[100px] sm:min-h-[120px] w-full",
      format: "auto",
    },
    horizontal: {
      container: "min-h-[90px] w-full",
      format: "horizontal",
    },
    "in-content": {
      container: "min-h-[250px] w-full",
      format: "fluid",
    },
    sidebar: {
      container: "hidden lg:block min-h-[250px] w-full max-w-[300px]",
      format: "vertical",
    },
    mobile: {
      container: "block md:hidden min-h-[100px] w-full",
      format: "auto",
    },
  };

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export function AdBanner({
  placement,
  variant = "responsive",
  className = "",
}: AdBannerProps) {
  const slotId = getAdSlotId(placement);
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!slotId || pushedRef.current) return;
    try {
      const consent = localStorage.getItem("toolvedika-consent");
      if (consent === "declined") return;
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // AdSense script not loaded or blocked
    }
  }, [slotId]);

  if (!slotId) {
    return null;
  }

  const config = variantClasses[variant];

  return (
    <aside
      aria-label="Advertisement"
      className={`my-6 flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/40 ${config.container} ${className}`}
    >
      <span className="mb-1.5 text-[10px] font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: "block" }}
        data-ad-client={adsConfig.client}
        data-ad-slot={slotId}
        data-ad-format={config.format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
