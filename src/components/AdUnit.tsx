"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE_CLIENT } from "@/lib/adsense";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

interface AdUnitProps {
  /**
   * Numeric slot from AdSense dashboard. When empty, the unit is not rendered
   * (Auto ads may still inject if enabled in the dashboard).
   */
  slot?: string;
  /** Reserved min-height to reduce CLS while the ad loads. */
  minHeight?: number;
  className?: string;
  /** Accessible label for the reserved region. */
  label?: string;
}

/**
 * Manual display ad unit. Remounts on client navigations so adsbygoogle.push
 * runs again after App Router transitions.
 */
export default function AdUnit({
  slot,
  minHeight = 90,
  className = "",
  label = "Advertisement",
}: AdUnitProps) {
  const pathname = usePathname();
  const pushed = useRef(false);

  useEffect(() => {
    if (!slot) return;
    pushed.current = false;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense may throw if the script is blocked or not yet ready.
    }
  }, [pathname, slot]);

  if (!slot) return null;

  return (
    <aside
      aria-label={label}
      className={`my-6 overflow-hidden rounded-lg border border-zinc-200/80 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-900/40 ${className}`}
      style={{ minHeight }}
    >
      <p className="sr-only">{label}</p>
      <ins
        key={`${pathname}-${slot}`}
        className="adsbygoogle"
        style={{ display: "block", minHeight }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
