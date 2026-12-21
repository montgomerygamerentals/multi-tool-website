/** Google AdSense publisher client ID (must match public/ads.txt). */
export const ADSENSE_CLIENT = "ca-pub-9025214646389350";

/**
 * Optional manual ad unit slot IDs from AdSense → Ads → By ad unit.
 * Leave empty to rely on Auto ads (enable Auto ads in the AdSense dashboard).
 * When you create display units, paste the numeric data-ad-slot values here.
 */
export const ADSENSE_SLOTS = {
  /** In-article / mid-tool display unit (recommended ~728×90 or responsive). */
  toolMid: "",
  /** Below-guide display unit. */
  toolBottom: "",
} as const;

export const ADSENSE_SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
