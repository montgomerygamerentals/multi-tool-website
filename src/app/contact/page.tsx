import type { Metadata } from "next";
import Link from "next/link";
import { brandedTitle, SITE_LEGAL_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

const contactTitle = brandedTitle("Contact");

export const metadata: Metadata = {
  title: { absolute: contactTitle },
  description: `Contact ${SITE_NAME} (${SITE_LEGAL_NAME}) about tools, privacy, advertising, or accessibility on fastfreetools.net.`,
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: contactTitle,
    siteName: SITE_NAME,
    url: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
        Contact
      </h1>
      <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
        {SITE_NAME} is operated by {SITE_LEGAL_NAME}. We read every message
        about broken tools, inaccurate copy, privacy questions, and partnership
        inquiries. Email is the fastest channel.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Email
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        <a
          href="mailto:hello@fastfreetools.net"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          hello@fastfreetools.net
        </a>
      </p>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        Please include the tool URL (for example{" "}
        <code className="text-sm">/tools/etsy-fee-calculator</code>), your
        browser name/version, and what you expected to happen. Do not attach
        private documents, photos of IDs, or tax returns — we cannot process
        those safely by email, and most tools never need them.
      </p>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        What we can and cannot help with
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-zinc-600 dark:text-zinc-400">
        <li>
          We can fix UI bugs, clarify formulas, and update outdated fee or tax
          table notes on educational calculators.
        </li>
        <li>
          We cannot provide financial, tax, medical, pregnancy, or legal advice.
          Calculator outputs are estimates for planning and learning.
        </li>
        <li>
          Marketplace fee tools use simplified illustrative rates. Always verify
          live fees inside Etsy, eBay, Amazon, or PayPal seller dashboards.
        </li>
        <li>
          Advertising / AdSense policy questions about this site: email us with
          “AdSense” in the subject; we do not control Google’s review timelines.
        </li>
      </ul>

      <h2 className="mt-10 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Operator details
      </h2>
      <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
        Legal entity: {SITE_LEGAL_NAME}
        <br />
        Website:{" "}
        <a
          href={SITE_URL}
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          {SITE_URL.replace(/^https:\/\//, "")}
        </a>
        <br />
        Related pages:{" "}
        <Link
          href="/about"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          About
        </Link>
        ,{" "}
        <Link
          href="/privacy"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          Privacy
        </Link>
        ,{" "}
        <Link
          href="/terms"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          Terms
        </Link>
        .
      </p>
    </div>
  );
}
