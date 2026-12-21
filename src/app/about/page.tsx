import type { Metadata } from "next";
import Link from "next/link";
import { brandedTitle, SITE_LEGAL_NAME, SITE_NAME, SITE_URL } from "@/lib/site";
import { categoryLabels, getToolsByCategory, tools, type ToolCategory } from "@/lib/tools";

const aboutTitle = brandedTitle("About");

export const metadata: Metadata = {
  title: { absolute: aboutTitle },
  description: `${SITE_NAME} is a free collection of ${tools.length}+ browser-based utilities operated by ${SITE_LEGAL_NAME}. Learn who we are, how the tools work, and why we keep processing on-device.`,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: aboutTitle,
    siteName: SITE_NAME,
    url: `${SITE_URL}/about`,
    description: `${SITE_NAME} is a free collection of browser-based utilities operated by ${SITE_LEGAL_NAME}.`,
  },
};

export default function AboutPage() {
  const byCategory = getToolsByCategory();
  const categories = Object.keys(categoryLabels) as ToolCategory[];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        About {SITE_NAME}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
        {SITE_NAME} ({SITE_URL.replace(/^https:\/\//, "")}) is a free library of{" "}
        {tools.length} working utilities that run in your web browser. The site
        is owned and operated by {SITE_LEGAL_NAME}. We publish calculators,
        converters, generators, and image tools people actually use — each with
        a real interactive widget, clear inputs, formulas when relevant, worked
        examples, and FAQ answers that match what the page does.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Who operates this site
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        {SITE_LEGAL_NAME} maintains {SITE_NAME}. There is no account wall and no
        paid “pro” tier required to use the tools. Advertising (Google AdSense)
        and optional partner links help cover hosting; they do not change the
        math or file processing on the page. For privacy, terms, or a tool bug
        report, use the{" "}
        <Link
          href="/contact"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          contact page
        </Link>{" "}
        or email hello@fastfreetools.net.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Why these pages exist
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        Search often surfaces thin pages that restate a formula without a
        working calculator, or copy the same boilerplate onto dozens of URLs. We
        build the opposite: one tool per job, unique instructions that mirror
        the on-screen fields, and category hubs that group related work (seller
        fees, home DIY volumes, image conversion, developer JSON/regex helpers).
        If a calculator has a formula, we show it. If an image tool never
        uploads your file, we say so on that page.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        How processing works
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        Almost every tool keeps your files, lists, and numbers in this browser
        session. Image HEIC conversion, compression, PDF helpers, and most
        finance math never send your inputs to our application servers. A few
        calculators (for example live currency rates) call a public API for
        market data only — never your balances. Details live on each tool page,
        in the{" "}
        <Link
          href="/privacy"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          privacy policy
        </Link>
        , and in the{" "}
        <Link
          href="/terms"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          terms of use
        </Link>
        .
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        What you will find here
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-600 dark:text-zinc-400">
        {categories.map((category) => (
          <li key={category}>
            <Link
              href={`/category/${category}`}
              className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {categoryLabels[category]}
            </Link>
            {" — "}
            {byCategory[category].length} tools
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Editorial standards
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        Guides describe the actual UI: field names, units (feet, pounds, USD),
        and the JavaScript formulas that power the result. Marketplace fee pages
        use simplified illustrative rates dated on the page and warn you to
        verify current seller dashboards. Health and paycheck tools are
        educational estimates — not medical, tax, or legal advice. We revise
        copy when tools change and keep a content-updated date for the sitemap.
      </p>

      <p className="mt-8">
        <Link
          href="/tools"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          Browse all tools →
        </Link>
      </p>
    </div>
  );
}
