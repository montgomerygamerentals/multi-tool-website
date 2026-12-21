import type { Metadata } from "next";
import Link from "next/link";
import { brandedTitle, SITE_LEGAL_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

const termsTitle = brandedTitle("Terms of Use");

export const metadata: Metadata = {
  title: { absolute: termsTitle },
  description: `Terms of use for ${SITE_NAME} free browser tools operated by ${SITE_LEGAL_NAME}. Educational calculators, acceptable use, and disclaimers.`,
  alternates: { canonical: `${SITE_URL}/terms` },
  openGraph: {
    title: termsTitle,
    siteName: SITE_NAME,
    url: `${SITE_URL}/terms`,
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Terms of Use
      </h1>
      <p className="mt-2 text-sm text-zinc-500">Last updated: December 21, 2026</p>
      <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
        These terms govern your use of {SITE_NAME} at{" "}
        {SITE_URL.replace(/^https:\/\//, "")}, operated by {SITE_LEGAL_NAME}.
        By using the site you agree to these terms and our{" "}
        <Link
          href="/privacy"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          privacy policy
        </Link>
        .
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        The service
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        We provide free, browser-based utilities (calculators, converters,
        generators, and similar tools) for personal and business planning. Tools
        are offered “as is” without warranties of accuracy, uptime, or fitness
        for a particular purpose. Results may contain rounding differences or
        simplified models (especially tax, paycheck, marketplace fee, pregnancy
        due-date, and health estimators).
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Not professional advice
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        Nothing on this site is financial, tax, legal, medical, nutritional, or
        engineering advice. Confirm critical decisions with a qualified
        professional and with official sources (IRS, clinicians, licensed
        contractors, marketplace seller help centers). DIY calculators estimate
        materials; they do not replace building codes or structural engineering.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Acceptable use
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-600 dark:text-zinc-400">
        <li>Do not attempt to disrupt, scrape abusively, or overload the site.</li>
        <li>
          Do not use tools to violate law, infringe others’ rights, or bypass
          security controls on third-party systems.
        </li>
        <li>
          Do not upload malware. Client-side tools process files in your browser;
          you remain responsible for the files you choose to open.
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Advertising and affiliate links
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        The site may display Google AdSense ads and optional partner/affiliate
        resource links. Ads and partner offers are not endorsements. We are not
        responsible for third-party landing pages, products, or privacy
        practices. Affiliate relationships, when present, are disclosed near the
        links.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Intellectual property
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        Site branding, layout, and original written guides are owned by{" "}
        {SITE_LEGAL_NAME} unless otherwise noted. You may use tool outputs you
        generate (for example a converted image or calculated number) for your
        own purposes. You may not systematically copy our guides to build a
        competing scraped content site.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Limitation of liability
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        To the fullest extent permitted by law, {SITE_LEGAL_NAME} is not liable
        for indirect, incidental, or consequential damages arising from use of
        the tools or reliance on estimates. If you are dissatisfied, your sole
        remedy is to stop using the site.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Changes
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        We may update these terms by posting a new “Last updated” date on this
        page. Continued use after changes constitutes acceptance.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Contact
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        Questions:{" "}
        <Link
          href="/contact"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          contact page
        </Link>{" "}
        or hello@fastfreetools.net.
      </p>
    </div>
  );
}
