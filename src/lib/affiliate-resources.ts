/**
 * Config-driven “Recommended Tools & Resources” for high-intent tool pages.
 *
 * HOW TO ADD AFFILIATE LINKS (no code changes beyond this file):
 * 1. Find or add a slug key matching a tool page (e.g. "etsy-fee-calculator").
 * 2. Set each item’s `url` to your full affiliate / partner URL.
 * 3. Set `affiliate: true` only for monetized links (adds rel="sponsored nofollow").
 * 4. Leave `url` empty (or omit the item) to hide that row — empty URLs never render.
 *
 * Do NOT invent affiliate IDs. Placeholder comments below show where real URLs go.
 */

export interface AffiliateResource {
  /** Visible link title. */
  title: string;
  /** Short helper blurb under the title. */
  description: string;
  /**
   * Full https URL. When empty/undefined the item is skipped (section stays hidden
   * if every item is empty).
   */
  url?: string;
  /** When true, link gets rel="sponsored noopener noreferrer". */
  affiliate?: boolean;
}

export interface AffiliateResourceGroup {
  /** Optional override for the section heading. */
  heading?: string;
  /** Intro line under the heading. */
  intro?: string;
  items: AffiliateResource[];
}

/**
 * Map of tool slug → resource group.
 * Only tools listed here can show the Recommended section.
 */
export const affiliateResourcesBySlug: Record<string, AffiliateResourceGroup> = {
  "etsy-fee-calculator": {
    heading: "Recommended tools & resources",
    intro:
      "Helpful seller resources related to Etsy fees and pricing. Links marked as partner may earn a commission.",
    items: [
      {
        title: "Etsy Seller Handbook — fees overview",
        description: "Official fee categories and program notes from Etsy.",
        url: "https://www.etsy.com/seller-handbook/",
        affiliate: false,
      },
      // Owner: paste your shipping-label / packaging / SEO tool affiliate URL below.
      {
        title: "Shipping & packaging supplies for handmade sellers",
        description:
          "Compare mailers, labels, and poly bags once you know your fee-adjusted margin.",
        // url: "https://your-affiliate-link.example/etsy-shipping",
        // affiliate: true,
      },
    ],
  },

  "ebay-fee-calculator": {
    heading: "Recommended tools & resources",
    intro:
      "Resources for eBay sellers estimating final value fees and promotions.",
    items: [
      {
        title: "eBay seller fees help",
        description: "Current final value and insertion fee documentation.",
        url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822",
        affiliate: false,
      },
      {
        title: "Inventory / listing helper (affiliate slot)",
        description: "Drop your preferred seller-tool affiliate URL here.",
        // url: "https://your-affiliate-link.example/ebay-tools",
        // affiliate: true,
      },
    ],
  },

  "amazon-fba-fee-calculator": {
    heading: "Recommended tools & resources",
    intro:
      "Planning links for Amazon referral and FBA fulfillment estimates.",
    items: [
      {
        title: "Amazon Seller Central — FBA fees",
        description: "Official FBA fee schedule and size-tier guidance.",
        url: "https://sellercentral.amazon.com/help/hub/reference/G200537500",
        affiliate: false,
      },
      {
        title: "Product research / FBA software (affiliate slot)",
        description: "Paste your Jungle Scout / Helium 10 / similar affiliate URL.",
        // url: "https://your-affiliate-link.example/fba-research",
        // affiliate: true,
      },
    ],
  },

  "paypal-fee-calculator": {
    heading: "Recommended tools & resources",
    intro: "Payment processing references for freelancers and small shops.",
    items: [
      {
        title: "PayPal merchant fees",
        description: "Domestic and cross-border rate tables from PayPal.",
        url: "https://www.paypal.com/us/webapps/mpp/merchant-fees",
        affiliate: false,
      },
      {
        title: "Invoicing / accounting add-on (affiliate slot)",
        description: "Paste your bookkeeping or invoicing partner URL here.",
        // url: "https://your-affiliate-link.example/invoicing",
        // affiliate: true,
      },
    ],
  },

  "paycheck-calculator": {
    heading: "Recommended tools & resources",
    intro: "Payroll and tax references — not a substitute for a CPA or employer payroll.",
    items: [
      {
        title: "IRS Tax Withholding Estimator",
        description: "Official tool for Form W-4 withholding checks.",
        url: "https://www.irs.gov/individuals/tax-withholding-estimator",
        affiliate: false,
      },
      {
        title: "High-yield savings / banking offer (affiliate slot)",
        description: "Optional partner link once take-home pay is estimated.",
        // url: "https://your-affiliate-link.example/savings",
        // affiliate: true,
      },
    ],
  },

  "mortgage-calculator": {
    heading: "Recommended tools & resources",
    intro: "Mortgage math companions — verify rates with a licensed lender.",
    items: [
      {
        title: "Consumer Financial Protection Bureau — mortgages",
        description: "Independent education on loans, closing costs, and rights.",
        url: "https://www.consumerfinance.gov/consumer-tools/mortgages/",
        affiliate: false,
      },
      {
        title: "Mortgage rate marketplace (affiliate slot)",
        description: "Paste your LendingTree / Bankrate / broker affiliate URL.",
        // url: "https://your-affiliate-link.example/mortgage",
        // affiliate: true,
      },
    ],
  },

  "loan-calculator": {
    heading: "Recommended tools & resources",
    intro: "Personal loan planning links. Always compare APRs from multiple lenders.",
    items: [
      {
        title: "CFPB — personal loans",
        description: "What to watch for before signing a consumer loan.",
        url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-personal-loan-en-907/",
        affiliate: false,
      },
      {
        title: "Loan comparison marketplace (affiliate slot)",
        description: "Paste your personal-loan affiliate URL here.",
        // url: "https://your-affiliate-link.example/personal-loan",
        // affiliate: true,
      },
    ],
  },

  "json-formatter": {
    heading: "Recommended tools & resources",
    intro: "Developer tooling related to JSON APIs and debugging.",
    items: [
      {
        title: "JSON.org specification",
        description: "Language-independent JSON data interchange overview.",
        url: "https://www.json.org/json-en.html",
        affiliate: false,
      },
      {
        title: "API client / hosting credit (affiliate slot)",
        description: "Paste your Postman / hosting / CDN affiliate URL.",
        // url: "https://your-affiliate-link.example/dev-tools",
        // affiliate: true,
      },
    ],
  },

  "regex-tester": {
    heading: "Recommended tools & resources",
    intro: "Regex learning and testing companions for developers.",
    items: [
      {
        title: "MDN — Regular expressions",
        description: "Authoritative JavaScript RegExp documentation.",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions",
        affiliate: false,
      },
      {
        title: "Developer course / book (affiliate slot)",
        description: "Paste your education affiliate URL if you promote one.",
        // url: "https://your-affiliate-link.example/regex-course",
        // affiliate: true,
      },
    ],
  },

  // New high-intent tools (same config pattern)
  "etsy-digital-download-fee-calculator": {
    heading: "Recommended tools & resources",
    intro: "Digital-product sellers: fees, delivery, and file hosting ideas.",
    items: [
      {
        title: "Etsy digital downloads help",
        description: "How digital files and automatic delivery work on Etsy.",
        url: "https://help.etsy.com/hc/en-us/articles/115014486127",
        affiliate: false,
      },
      {
        title: "Digital product marketplace / course (affiliate slot)",
        description: "Paste your affiliate URL for courses or digital asset packs.",
        // url: "https://your-affiliate-link.example/digital-products",
        // affiliate: true,
      },
    ],
  },

  "3d-print-cost-calculator": {
    heading: "Recommended tools & resources",
    intro: "Filament, electricity, and marketplace fee planning for makers.",
    items: [
      {
        title: "Filament & printer supplies (affiliate slot)",
        description: "Paste your Amazon / specialty filament affiliate URL.",
        // url: "https://your-affiliate-link.example/filament",
        // affiliate: true,
      },
    ],
  },

  "pod-profit-calculator": {
    heading: "Recommended tools & resources",
    intro: "Print-on-demand margin planning across Etsy, Shopify, and Amazon.",
    items: [
      {
        title: "POD platform comparison notes (affiliate slot)",
        description: "Paste Printful / Printify / similar partner URLs here.",
        // url: "https://your-affiliate-link.example/pod",
        // affiliate: true,
      },
    ],
  },

  "amazon-fba-vs-fbm-calculator": {
    heading: "Recommended tools & resources",
    intro: "Compare fulfilled-by-Amazon vs merchant-fulfilled economics.",
    items: [
      {
        title: "Amazon FBA vs FBM help",
        description: "Official overview of fulfillment channels.",
        url: "https://sell.amazon.com/fulfillment-by-amazon",
        affiliate: false,
      },
      {
        title: "Seller software (affiliate slot)",
        description: "Paste your FBA analytics affiliate URL.",
        // url: "https://your-affiliate-link.example/fba-vs-fbm",
        // affiliate: true,
      },
    ],
  },

  "heic-to-jpg-under-1mb": {
    heading: "Recommended tools & resources",
    intro: "iPhone photo conversion for forms with strict upload size limits.",
    items: [
      {
        title: "Apple HEIF/HEIC overview",
        description: "Background on HEIC used by modern iPhones.",
        url: "https://support.apple.com/en-us/116943",
        affiliate: false,
      },
    ],
  },
};

/** Visible items only (non-empty https URLs). */
export function getVisibleAffiliateResources(
  slug: string,
): AffiliateResourceGroup | null {
  const group = affiliateResourcesBySlug[slug];
  if (!group) return null;
  const items = group.items.filter(
    (item) => typeof item.url === "string" && /^https?:\/\//i.test(item.url),
  );
  if (items.length === 0) return null;
  return { ...group, items };
}
