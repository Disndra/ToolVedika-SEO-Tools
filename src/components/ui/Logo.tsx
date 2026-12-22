import React from "react";

interface LogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function Logo({
  size = 44,
  showWordmark = true,
  className = "",
}: LogoProps) {
  if (!showWordmark) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/favicon.ico"
        alt="ToolVedika"
        width={size}
        height={size}
        className={`shrink-0 rounded-lg object-contain ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex max-w-full items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/toolvedika-logo.png"
        alt="ToolVedika"
        width={212}
        height={44}
        className="block h-7 w-auto max-w-[165px] object-contain sm:h-10 sm:max-w-none md:h-11 dark:hidden"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/toolvedika-logo-dark.png"
        alt="ToolVedika"
        width={212}
        height={44}
        className="hidden h-7 w-auto max-w-[165px] object-contain sm:h-10 sm:max-w-none md:h-11 dark:block"
      />
    </span>
  );
}
