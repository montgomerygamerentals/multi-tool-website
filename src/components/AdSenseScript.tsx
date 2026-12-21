import Script from "next/script";
import { ADSENSE_SCRIPT_SRC } from "@/lib/adsense";

/**
 * Loads the AdSense library once for the whole app.
 * Uses next/script afterInteractive so it does not block first paint.
 * Keep the publisher meta tag in root layout for crawler verification.
 *
 * Dashboard requirement: enable Auto ads for this site, and/or create
 * display ad units and paste slot IDs into src/lib/adsense.ts.
 */
export default function AdSenseScript() {
  return (
    <Script
      id="adsense-loader"
      async
      src={ADSENSE_SCRIPT_SRC}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
