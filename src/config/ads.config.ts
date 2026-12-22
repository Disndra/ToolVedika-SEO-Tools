export type AdPlacement =
  | "heroBelow"
  | "midContent"
  | "directory"
  | "sidebar"
  | "footerAbove";

export const adsConfig = {
  client:
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-8232118766864640",
  /**
   * Manual ad units stay disabled until NEXT_PUBLIC_ADS_ENABLED="true"
   * and a valid non-empty slot ID is configured for the placement.
   */
  enabled: process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
  slots: {
    heroBelow: process.env.NEXT_PUBLIC_AD_SLOT_HERO_BELOW || "",
    midContent: process.env.NEXT_PUBLIC_AD_SLOT_MID_CONTENT || "",
    directory: process.env.NEXT_PUBLIC_AD_SLOT_DIRECTORY || "",
    sidebar: process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR || "",
    footerAbove: process.env.NEXT_PUBLIC_AD_SLOT_FOOTER_ABOVE || "",
  } satisfies Record<AdPlacement, string>,
} as const;

export function getAdSlotId(placement: AdPlacement): string | null {
  if (!adsConfig.enabled) return null;
  const slot = adsConfig.slots[placement]?.trim();
  return slot ? slot : null;
}
