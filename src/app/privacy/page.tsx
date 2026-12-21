import type { Metadata } from "next";
import Link from "next/link";
import { brandedTitle, SITE_LEGAL_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

const privacyTitle = brandedTitle("Privacy Policy");

export const metadata: Metadata = {
  title: { absolute: privacyTitle },
  description: `How ${SITE_NAME} (${SITE_LEGAL_NAME}) handles data. Most tools process files and numbers in your browser. This policy covers cookies, Google AdSense, analytics, and the few network requests we make.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
  openGraph: {
    title: privacyTitle,
    siteName: SITE_NAME,
    url: `${SITE_URL}/privacy`,
  },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-zinc-500">Last updated: December 21, 2026</p>
      <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
        {SITE_NAME} (“the site”) is operated by {SITE_LEGAL_NAME} (“we”, “us”).
        This policy explains what happens to information when you use{" "}
        {SITE_URL.replace(/^https:\/\//, "")}. We do not require accounts. Most
        tools are designed so your content never reaches our application
        servers.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        What stays in your browser
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        Image converters (including HEIC), compressors, croppers, PDF helpers,
        text utilities, hashes, passwords, seller fee calculators, DIY volume
        tools, and most other calculators process what you type or upload
        locally with client-side JavaScript (and WebAssembly where noted on the
        tool). Closing the tab discards that data unless a tool explicitly saves
        to this browser’s local storage (the notepad is one example). We do not
        receive those files or calculator inputs on our servers.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Network requests we may make
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-600 dark:text-zinc-400">
        <li>
          Hosting delivers HTML, CSS, and JavaScript from our CDN/host (currently
          Vercel). Standard server logs may include IP address, user agent, and
          requested URL for security and reliability.
        </li>
        <li>
          A small number of tools call public third-party APIs for reference
          data (for example exchange rates). Those requests send currency codes
          or similar parameters — not your balances or documents.
        </li>
        <li>
          Vercel Analytics may collect aggregated, privacy-oriented traffic
          metrics.
        </li>
        <li>
          Google AdSense may load advertising scripts and set cookies as
          described below.
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Advertising and cookies
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        We use Google AdSense to display ads. Google and its partners may use
        cookies or similar technologies to serve and measure ads, including
        personalized ads where allowed by your region and consent settings. You
        can review Google’s advertising policies and opt-out options at{" "}
        <a
          href="https://policies.google.com/technologies/ads"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
          rel="noopener noreferrer"
          target="_blank"
        >
          policies.google.com/technologies/ads
        </a>
        . We do not sell a list of the files you processed — because we never
        receive that list. Theme preference may be stored in local storage on
        your device only.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Affiliate and partner links
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        Some tool pages may show a “Recommended tools & resources” section. When
        a link is marked as a partner/affiliate link, we may earn a commission
        if you purchase through it. Partner links are disclosed on the page and
        use appropriate <code className="text-sm">rel</code> attributes. Clicking
        them is optional and does not affect calculator results.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Children
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        The site is intended for a general audience. We do not knowingly collect
        personal information from children under 13. Contact us if you believe a
        child has submitted personal information through email.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Contact
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        Privacy questions for {SITE_LEGAL_NAME}: use the{" "}
        <Link
          href="/contact"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          contact page
        </Link>{" "}
        or email{" "}
        <a
          href="mailto:hello@fastfreetools.net"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          hello@fastfreetools.net
        </a>
        . See also our{" "}
        <Link
          href="/terms"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          terms of use
        </Link>
        .
      </p>
    </div>
  );
}
