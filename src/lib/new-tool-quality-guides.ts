import type { ToolGuide } from "./tool-guide-types";

const PRIVACY =
  "This tool runs entirely in your browser. Your files and numbers never leave your device — nothing is uploaded to our servers.";

/** Guides for newly added high-intent revenue tools. */
export const newToolQualityGuides: Record<string, ToolGuide> = {
  "heic-to-jpg-under-1mb": {
    whatItDoes:
      "This tool converts an iPhone HEIC or HEIF photo to JPEG and compresses it under a size cap: 1 MB, 500 KB, or 200 KB. It searches JPEG quality first, then scales the image down if quality alone cannot hit the cap, and shows original vs output size before you download.",
    whatIsHeading: "Why convert HEIC to JPG under 1 MB?",
    whatIs:
      "iPhones save photos as HEIC to keep quality high in less space. Many job portals, school forms, visa uploads, and older Windows apps still reject HEIC, and they often cap attachments at 1 MB or even 200 KB. A plain HEIC-to-JPG conversion can still miss the cap because a full-resolution JPEG at high quality is frequently larger than 1 MB. This page is built for that second problem: format plus a hard file-size limit.",
    howItWorks:
      "The browser decodes HEIC with heic2any, draws the photo on a canvas, and encodes JPEG. For the chosen cap, it binary-searches quality between about 40% and 92% to keep the highest quality that still fits. If even 40% quality is too large, it reduces pixel dimensions and searches again. Processing stays on your device.",
    formula:
      "Target examples: 1 MB = 1,048,576 bytes; 500 KB = 512,000 bytes; 200 KB = 204,800 bytes.\nIf size(quality) > cap, lower quality; if minimum quality still exceeds the cap, scale width and height and retry.",
    whyUse:
      "Guessing a quality slider wastes time when a form simply says “file too large.” A target-size converter aims at the cap, reports whether it succeeded, and lets you download a JPG the portal will accept.",
    howToUse: [
      "Drop a .heic or .heif photo. The page decodes it locally for preview.",
      "Choose Under 1 MB, 500 KB, or 200 KB to match the form’s limit.",
      "Convert, then compare original HEIC size with the JPEG output size and dimensions.",
      "Download the JPG if it is under the cap. If conversion cannot reach 200 KB, try a looser preset or crop first.",
    ],
    useCases: [
      "Upload an iPhone ID photo to a portal that lists JPEG and 1 MB max.",
      "Email a receipt photo when the mailbox rejects HEIC.",
      "Submit a 200 KB headshot to a scholarship or badge system.",
      "Shrink a vacation HEIC for a form without installing desktop software.",
    ],
    supportedFormats: [
      "Input: HEIC, HEIF (.heic, .heif)",
      "Output: JPEG under the selected size cap",
    ],
    privacy:
      "Photos are decoded and compressed in your browser. Files are not uploaded to our servers.",
    sections: [
      {
        heading: "Quality search vs shrinking pixels",
        body: "Lower JPEG quality removes detail while keeping the same width and height. That is enough when a photo is only slightly over the cap. A 12-megapixel image aimed at 200 KB usually needs fewer pixels as well, or faces turn blocky. The tool prefers quality reduction first so small overages stay sharp, then scales only when needed.",
      },
      {
        heading: "1 MB vs 1,000,000 bytes",
        body: "This tool treats 1 MB as 1,048,576 bytes (1024 × 1024), which matches many operating-system file dialogs. A few sites mean 1,000,000 bytes. If a portal still rejects a file that this page reports as under 1 MB, use the 500 KB preset for extra headroom.",
      },
      {
        heading: "When to use the plain HEIC to JPG converter",
        body: "If the destination accepts HEIC or has no tight size cap, the regular HEIC to JPG converter is enough. Use this page when the rejection message is about megabytes or kilobytes, not about the HEIC format alone. You can also run Image Compressor on a JPEG you already exported.",
      },
    ],
    faqs: [
      {
        question: "Will the JPG always land under the cap?",
        answer:
          "The tool keeps trying lower quality and smaller dimensions until the JPEG fits or the image is already very small. If it cannot reach the cap, it shows an error and the smallest size it achieved.",
      },
      {
        question: "Does this work on Live Photos or HEIC bursts?",
        answer:
          "It converts the still image the decoder returns. Live Photo video and extra burst frames are not exported.",
      },
      {
        question: "Is EXIF location kept?",
        answer:
          "Canvas JPEG export typically drops camera metadata, including GPS. That is usually helpful before you upload a photo to a public form.",
      },
      {
        question: "Why did my browser fail to open the HEIC?",
        answer:
          "Some HEIC variants or damaged files do not decode in heic2any. Export JPEG from the iPhone (Settings → Camera → Formats → Most Compatible) and compress that JPEG instead.",
      },
    ],
  },
  "etsy-digital-download-fee-calculator": {
    whatItDoes:
      "This Etsy digital download fee calculator estimates listing, transaction, payment processing, and optional Offsite Ads fees on a file you sell with $0 shipping. It also shows net profit and the list price that hits a target margin after those fees and your product cost.",
    whatIsHeading: "What is an Etsy digital download fee?",
    whatIs:
      "A digital download on Etsy is a file — printables, SVGs, planners, fonts, patterns — delivered automatically after payment. There is no postage, but Etsy still charges the $0.20 listing fee, 6.5% transaction fee, and payment processing (typically 3% + $0.25 in the US). If the order is attributed to Offsite Ads, Etsy adds 12% or 15% of the order total, capped at $100. Because digital prices are often $3–$15, the fixed cents eat a larger share of the sale than they do on a $40 physical mug.",
    howItWorks:
      "Enter the digital price, optional design or asset cost, and whether this modeled sale is organic (0% Offsite Ads) or attributed at 12% or 15%. The tool applies current typical US rates, keeps shipping at $0, and solves a break-even list price for the margin you want. Offsite Ads are capped at $100, which only matters on unusually expensive digital bundles.",
    formula:
      "Fees = $0.20 + 6.5% × price + (3% × price + $0.25) + Offsite Ads\nNet = price − fees − product cost\nMargin = net ÷ price\nTarget price ≈ ($0.45 + cost) ÷ (1 − variable fee rates − target margin)",
    whyUse:
      "Physical Etsy calculators mix in shipping that digital shops never charge. Using a $0-shipping model stops you from padding postage into a PDF price — and stops you from ignoring the fixed $0.45 that wrecks cheap downloads.",
    howToUse: [
      "Enter the digital listing price and any product cost (fonts, mockups, stock assets).",
      "Choose Offsite Ads: 0% for organic, 12% or 15% for an attributed ad sale.",
      "Set a target margin percent to see the list price that still hits it.",
      "Read the fee breakdown, net profit, organic comparison, and suggested list price.",
    ],
    useCases: [
      "Price a $5 SVG pack so fixed fees do not erase the sale.",
      "Compare organic net vs Offsite Ads net on the same printable.",
      "Find the lowest digital price that still keeps a 50% margin.",
      "Decide whether a $2.50 impulse download is worth the listing fee.",
    ],
    supportedFormats: [
      "USD listing price and optional product cost",
      "Offsite Ads presets: 0%, 12%, 15%",
      "Target margin percent for break-even list price",
    ],
    privacy: PRIVACY,
    sections: [
      {
        heading: "Why digital margin math is different",
        body: "Physical sellers often recover postage from the buyer. Digital sellers cannot. Your entire Etsy take is the item price, so every fee comes out of that number. A $4 download pays the same $0.20 listing and $0.25 processing cents as a $40 download. Percentage fees also apply to the item price only when shipping is zero. That is why cheap files look profitable until you subtract fixed fees, and why a $12–$18 price band is common for printables.",
      },
      {
        heading: "Offsite Ads vs Etsy Ads",
        body: "Offsite Ads are charged only when Etsy attributes the order to an offsite click, at 15% for shops under $10,000 in trailing sales and 12% after that, with a $100 cap. Etsy Ads (on-site promoted listings) are a separate daily budget and are not in this calculator. Model 0% for a typical organic sale and 15% when you want the worst-case attributed order.",
      },
      {
        heading: "Multi-quantity digital listings",
        body: "If a digital listing is set up so each sale renews or consumes quantity, listing fees can repeat. This tool models one sale. For a file that sells hundreds of times, multiply listing renewals separately if your listing settings charge them.",
      },
    ],
    faqs: [
      {
        question: "Does Etsy charge shipping fees on digital downloads?",
        answer:
          "No. Digital orders have $0 shipping, so transaction and processing apply to the item price. You should not add a shipping line to the fee math.",
      },
      {
        question: "What US fee rates does this use?",
        answer:
          "Defaults are $0.20 listing, 6.5% transaction, and 3% + $0.25 processing, plus Offsite Ads at 0%, 12%, or 15% with a $100 cap. Confirm current rates in Etsy Payments because country and currency change processing.",
      },
      {
        question: "How is the break-even list price calculated?",
        answer:
          "It solves for the price where (price − fees − cost) ÷ price equals your target margin, including the Offsite Ads rate you selected. Fixed fees mean the required price is higher than a simple markup on cost.",
      },
      {
        question: "Is this tax or accounting advice?",
        answer:
          "No. It is a planning calculator. VAT, sales tax remittance, currency conversion, and income tax are outside the model.",
      },
    ],
  },
  "3d-print-cost-calculator": {
    whatItDoes:
      "This 3D print cost calculator turns filament grams, spool price, print hours, electricity, optional printer wear, failure rate, and marketplace fees into a failure-adjusted cost, suggested selling price, and profit.",
    whatIsHeading: "What goes into 3D print cost?",
    whatIs:
      "A printed part costs more than the plastic you can see. You pay for the grams the slicer reports (part + supports + brim), the kilowatt-hours the printer draws, and a share of failed prints that used filament and machine time without becoming a sale. If you sell on Etsy or another marketplace, a percent fee comes off the list price. Target margin is profit divided by selling price, not a markup on filament alone.",
    howItWorks:
      "Material cost is (grams used ÷ spool grams) × spool price. Electricity is hours × watts ÷ 1000 × your kWh rate. Depreciation, if entered, is hours × dollars per hour. Direct cost is the sum of those three. Failure-adjusted cost divides direct cost by (1 − failure rate) so scrapped prints are paid for by the keepers. Suggested price then covers that cost, the marketplace percent, and your target margin.",
    formula:
      "Material = (filament g ÷ spool g) × spool $\nElectricity = hours × (watts ÷ 1000) × $/kWh\nDirect = material + electricity + hours × depreciation\nFailure-adjusted = direct ÷ (1 − failure rate)\nSuggested price = failure-adjusted ÷ (1 − marketplace fee − target margin)",
    whyUse:
      "Pricing a print as “$1 of PLA” ignores power, supports, failed first layers, and Etsy fees. This calculator keeps those lines visible so a 4-hour job is not sold like a 20-minute keychain.",
    howToUse: [
      "Enter slicer grams, spool price, and spool weight (usually 1000 g).",
      "Enter print hours, your electricity rate, and printer wattage.",
      "Optionally add depreciation per hour, failure rate, marketplace fee, and target margin.",
      "Read material, electricity, failure-adjusted cost, suggested price, and profit. Override sale price if you already listed the item.",
    ],
    useCases: [
      "Price a PLA planter for Etsy after an 8% scrap rate.",
      "See whether a long PETG print is worth the machine time.",
      "Compare a 1 kg $18 spool vs a $28 specialty spool on the same model.",
      "Set a wholesale price that still covers failures and marketplace fees.",
    ],
    supportedFormats: [
      "Grams, hours, watts, $/kWh, and USD amounts",
      "Failure rate, marketplace fee, and target margin as percents",
    ],
    privacy: PRIVACY,
    sections: [
      {
        heading: "Where to read grams and hours",
        body: "Use the slicer’s estimated filament weight, including supports, brim, raft, and purge if your machine purges a lot. Print time should be the slicer estimate, not wall-clock time that includes heating if you want a tighter number — or include heat-up if the printer idles hot. Wattage is average draw while printing, often 80–200 W on desktop FDM machines, not the power-supply peak printed on the brick.",
      },
      {
        heading: "Failure rate is not waste percent on filament",
        body: "An 8% failure rate means about 8 of 100 starts never become a sellable part. Dividing cost by 0.92 spreads those losses. Adding 8% on top of cost is close but slightly different. Either way, a shop that never counts failures will underprice the jobs that do finish.",
      },
      {
        heading: "Marketplace fee is a blend",
        body: "The default 11% is a planning blend for Etsy-like selling (transaction + processing, with a little room for listing cents on a typical print price). If you sell locally for cash, set the fee to 0. If Offsite Ads hit often, raise the percent.",
      },
    ],
    faqs: [
      {
        question: "Should I include support material?",
        answer:
          "Yes. Supports, brims, and rafts consume filament you paid for. Enter the slicer total, not the finished part weight on a kitchen scale, unless you weighed a real print.",
      },
      {
        question: "What wattage should I use?",
        answer:
          "Use average printing wattage from a plug meter if you have one. Otherwise 100–150 W is a common desktop FDM range. Enclosed or high-temp printers run higher.",
      },
      {
        question: "Is margin the same as markup?",
        answer:
          "No. A 40% margin means profit is 40% of the selling price. A 40% markup means profit is 40% of cost. This tool uses margin.",
      },
      {
        question: "Does this include my labor?",
        answer:
          "Not unless you fold labor into depreciation or product cost. Removing supports and packing is real time — add it if you need a wage in the price.",
      },
    ],
  },
  "pod-profit-calculator": {
    whatItDoes:
      "This print-on-demand profit calculator estimates net profit and margin per unit on Etsy, Shopify, or Amazon from base product cost, shipping, sale price, platform fees, and optional ad spend or ROAS. It also reports break-even ROAS.",
    whatIsHeading: "What is print-on-demand profit?",
    whatIs:
      "Print-on-demand (POD) means a partner prints and ships each order after the customer pays. Your unit cost is the blank plus print (base cost) plus the shipping the partner charges you. Platform fees depend on where you listed the item. Ads, if you buy them, come out of what is left. Profit is not “sale price minus blank.” A $28 tee with a $12.50 base and $4.75 shipping can still lose money after Etsy fees and a weak ROAS.",
    howItWorks:
      "Choose Etsy, Shopify, or Amazon to load typical fee percent and fixed cents, then override if your category differs. Contribution before ads is sale price minus base, shipping, and platform fees. If you enter ad spend per sale, that amount is subtracted. If you enter ROAS, ad cost is sale price ÷ ROAS. Break-even ROAS is sale price ÷ contribution before ads: below that ratio, ads cost more than the unit can support.",
    formula:
      "Platform fees = sale × fee % + fixed fee\nContribution = sale − base − shipping − platform fees\nAd cost from ROAS = sale ÷ ROAS\nNet = contribution − ads\nMargin = net ÷ sale\nBreak-even ROAS = sale ÷ contribution (when contribution > 0)",
    whyUse:
      "POD dashboards celebrate revenue and ROAS. This page asks whether a single order still pays you after the blank, the label, and the marketplace. That is the number that decides whether you scale a design or kill it.",
    howToUse: [
      "Pick Etsy, Shopify, or Amazon and confirm the fee percent and fixed fee.",
      "Enter base product cost, shipping cost, and sale price from your POD partner and listing.",
      "Optionally add ad spend per sale, or switch to ROAS.",
      "Read net profit, margin, contribution before ads, and break-even ROAS.",
    ],
    useCases: [
      "Check if a $24 Etsy tee survives 9.5% fees and $5 ads.",
      "Compare the same hoodie on Shopify vs Amazon referral.",
      "Find the ROAS you must beat before scaling Meta or Etsy Ads.",
      "See how a $2 shipping increase wipes a thin POD margin.",
    ],
    supportedFormats: [
      "USD base cost, shipping, sale price, fixed fees, and ad spend",
      "Platform presets for Etsy, Shopify, and Amazon",
      "ROAS as revenue divided by ad spend",
    ],
    privacy: PRIVACY,
    sections: [
      {
        heading: "ROAS is not ROI",
        body: "ROAS = attributed revenue ÷ ad spend. A 3.0 ROAS on a $30 sale means $10 of ads. If contribution before ads is only $8, that campaign loses $2 per order. Break-even ROAS for that SKU is 30 ÷ 8 = 3.75. Always compare campaign ROAS to the SKU’s break-even ROAS, not to a generic “3 is good” rule.",
      },
      {
        heading: "Platform fee defaults",
        body: "Etsy defaults blend 6.5% transaction and 3% processing with $0.20 + $0.25 fixed, shown as 9.5% + $0.45. Shopify defaults to a typical US card rate of 2.9% + $0.30. Amazon defaults to 15% referral only — add FBA or inbound costs into base or shipping if Amazon fulfills the unit. Offsite Ads, Amazon ads, and Shopify plan fees are extra.",
      },
      {
        heading: "Free shipping still has a cost",
        body: "If the listing says free shipping, the buyer paid $0 extra but the POD partner still invoices you for the label. Put that label cost in the shipping field. Raising the sale price is how you fund “free” shipping.",
      },
    ],
    faqs: [
      {
        question: "What is break-even ROAS?",
        answer:
          "It is the ROAS at which ad cost equals contribution before ads. Sale price ÷ contribution. If a campaign’s ROAS is lower, each attributed order loses money on this SKU.",
      },
      {
        question: "Can I change the fee percent?",
        answer:
          "Yes. Presets are starting points. Amazon apparel, Shopify with a third-party gateway, and Etsy Offsite Ads all differ — edit the percent and fixed fee to match your statement.",
      },
      {
        question: "Should base cost include the print?",
        answer:
          "Yes. Use the POD invoice amount for that blank and print method, not the blank’s wholesale price before printing.",
      },
      {
        question: "Does this include returns?",
        answer:
          "No. POD reprints and refunds are extra. If a design has a high return rate, lower the expected net yourself.",
      },
    ],
  },
  "amazon-fba-vs-fbm-calculator": {
    whatItDoes:
      "This Amazon FBA vs FBM calculator compares net profit and ROI on the same SKU when Amazon fulfills the order versus when you merchant-fulfill it. Shared inputs are sale price, COGS, and referral percent; FBA adds fulfillment and storage, FBM adds outbound shipping and optional pick-pack cost.",
    whatIsHeading: "What is FBA vs FBM?",
    whatIs:
      "Fulfillment by Amazon (FBA) means you send inventory to Amazon, and Amazon picks, packs, ships, and handles much of the customer service. You pay a fulfillment fee by size and weight plus storage. Fulfilled by Merchant (FBM) means you (or your 3PL) ship each order. You pay postage and labor, and you usually skip FBA storage. Referral fees apply either way. The better channel is the one that leaves more net profit after those different fulfillment costs — not the one with the nicer badge.",
    howItWorks:
      "Both sides subtract the same referral fee and COGS from the sale price. FBA then subtracts the fulfillment fee and a per-unit storage estimate. FBM subtracts the outbound label and any pick/pack time cost you assign. The page shows net profit, margin, ROI on COGS, and which side keeps more per unit.",
    formula:
      "Referral = sale price × referral %\nFBA net = price − referral − FBA fulfillment − storage − COGS\nFBM net = price − referral − outbound shipping − pick/pack − COGS\nROI = net ÷ COGS",
    whyUse:
      "A low FBA fee on a small standard item can beat your home shipping rate. A bulky item can do the opposite. Side-by-side math stops you from moving a whole catalog to FBA because one SKU worked.",
    howToUse: [
      "Enter sale price, COGS, and the referral percent for the category.",
      "Enter the FBA fulfillment fee from Seller Central and a monthly storage amount per unit.",
      "Enter what you actually pay to ship FBM, plus optional pick and pack labor.",
      "Compare net profit, margin, and ROI. Recheck bulky or slow SKUs separately.",
    ],
    useCases: [
      "Decide FBA vs FBM for a small gadget at $29.99.",
      "See whether Q4 storage wipes FBA’s fulfillment advantage.",
      "Price a handmade item you already ship daily against FBA fees.",
      "Compare ROI on COGS when cash is tied up in Amazon warehouses.",
    ],
    supportedFormats: [
      "USD sale price, COGS, fulfillment, storage, shipping, and labor",
      "Referral fee as a percent",
    ],
    privacy: PRIVACY,
    sections: [
      {
        heading: "Where to get the FBA fulfillment fee",
        body: "Amazon’s fee depends on size tier, shipping weight, and sometimes apparel vs non-apparel. Use the fee preview in Seller Central for that ASIN, not a generic $3.50. This calculator does not guess dimensions. If you only have a rough number, treat the result as a first pass.",
      },
      {
        heading: "Storage is easy to undercount",
        body: "Monthly storage is charged on cubic feet, with higher rates in October–December. Divide a month’s storage bill by units on hand, or estimate cubic feet × the current rate. Slow SKUs can lose FBA’s shipping advantage to storage alone.",
      },
      {
        heading: "FBM labor is a real cost",
        body: "If packing takes eight minutes and your time is worth $15/hour, that is $2 per order before postage. Leaving pick/pack at $0 makes FBM look cheaper than it is. Include packaging materials in shipping if they are not already in COGS.",
      },
    ],
    faqs: [
      {
        question: "Does FBM still pay Amazon referral fees?",
        answer:
          "Yes. Referral is charged on the sale whether Amazon or you fulfill. This tool applies the same referral percent to both columns.",
      },
      {
        question: "What ROI does this show?",
        answer:
          "ROI here is net profit divided by COGS. It is a simple per-unit return on product cost, not annualized ROI and not ROAS on ads.",
      },
      {
        question: "Are inbound shipping and placement fees included?",
        answer:
          "Not as separate lines. Add inbound freight into COGS or into the FBA fulfillment field if you want them in the comparison.",
      },
      {
        question: "Should I switch a SKU based on one calculation?",
        answer:
          "Use this as a planning comparison, then confirm fees, Buy Box, and Prime eligibility in Seller Central. Customer experience and storage limits can outweigh a few cents of net.",
      },
    ],
  }
};
