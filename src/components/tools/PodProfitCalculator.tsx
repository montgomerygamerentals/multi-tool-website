"use client";

import { useMemo, useState } from "react";
import StepsList from "@/components/tools/shared/StepsList";
import {
  FinanceDisclaimer,
  FinanceField,
  ResultHero,
  ResultStat,
  ToolPanel,
} from "@/components/tools/shared/FinanceUi";
import {
  financeInputClass,
  formatPct,
  formatUsd,
  parseAmount,
} from "@/lib/finance";

type Platform = "etsy" | "shopify" | "amazon";

const PLATFORM_DEFAULTS: Record<
  Platform,
  { label: string; feePct: string; feeFixed: string; note: string }
> = {
  etsy: {
    label: "Etsy",
    feePct: "9.5",
    feeFixed: "0.45",
    note: "Blended 6.5% transaction + 3% processing, plus $0.20 listing and $0.25 processing. Offsite Ads are extra.",
  },
  shopify: {
    label: "Shopify",
    feePct: "2.9",
    feeFixed: "0.30",
    note: "Typical Shopify Payments US online card rate. Your plan’s monthly fee is not a per-unit cost here.",
  },
  amazon: {
    label: "Amazon",
    feePct: "15",
    feeFixed: "0",
    note: "Illustrative 15% referral. FBA fulfillment, storage, and closing fees are not in the default — raise the percent or add them into shipping/base cost.",
  },
};

export default function PodProfitCalculator() {
  const [baseCost, setBaseCost] = useState("12.50");
  const [shipping, setShipping] = useState("4.75");
  const [salePrice, setSalePrice] = useState("28");
  const [platform, setPlatform] = useState<Platform>("etsy");
  const [feePct, setFeePct] = useState(PLATFORM_DEFAULTS.etsy.feePct);
  const [feeFixed, setFeeFixed] = useState(PLATFORM_DEFAULTS.etsy.feeFixed);
  const [adMode, setAdMode] = useState<"spend" | "roas">("spend");
  const [adSpend, setAdSpend] = useState("0");
  const [roas, setRoas] = useState("");

  function applyPlatform(next: Platform) {
    setPlatform(next);
    setFeePct(PLATFORM_DEFAULTS[next].feePct);
    setFeeFixed(PLATFORM_DEFAULTS[next].feeFixed);
  }

  const result = useMemo(() => {
    const base = parseAmount(baseCost);
    const ship = parseAmount(shipping) ?? 0;
    const price = parseAmount(salePrice);
    const pct = parseAmount(feePct);
    const fixed = parseAmount(feeFixed) ?? 0;
    if (
      base === null ||
      base < 0 ||
      price === null ||
      price < 0 ||
      pct === null ||
      pct < 0 ||
      ship < 0 ||
      fixed < 0
    ) {
      return null;
    }

    const platformFees = price * (pct / 100) + fixed;
    const contributionBeforeAds = price - base - ship - platformFees;

    let ads = 0;
    const spend = parseAmount(adSpend);
    const roasValue = parseAmount(roas);
    if (adMode === "spend") {
      ads = spend !== null && spend > 0 ? spend : 0;
    } else if (roasValue !== null && roasValue > 0) {
      ads = price / roasValue;
    }

    const net = contributionBeforeAds - ads;
    const marginPct = price > 0 ? (net / price) * 100 : 0;
    const breakEvenRoas =
      contributionBeforeAds > 0 ? price / contributionBeforeAds : null;
    const maxAdSpend = Math.max(0, contributionBeforeAds);

    const steps = [
      `Unit COGS = base ${formatUsd(base)} + shipping ${formatUsd(ship)} = ${formatUsd(base + ship)}.`,
      `${PLATFORM_DEFAULTS[platform].label} fees ≈ ${formatPct(pct, 1)} of ${formatUsd(price)} + ${formatUsd(fixed)} = ${formatUsd(platformFees)}.`,
      `Contribution before ads = price − COGS − fees = ${formatUsd(contributionBeforeAds)}.`,
    ];

    if (ads > 0) {
      steps.push(
        adMode === "roas" && roasValue
          ? `Ad cost from ROAS ${roasValue.toFixed(2)}: ${formatUsd(price)} ÷ ${roasValue.toFixed(2)} = ${formatUsd(ads)} per attributed sale.`
          : `Ad spend per unit ${formatUsd(ads)}.`,
      );
    } else {
      steps.push("No ad spend entered — net is organic unit profit.");
    }

    steps.push(
      `Net profit ${formatUsd(net)}. Margin ${formatPct(marginPct)}.`,
    );

    if (breakEvenRoas !== null) {
      steps.push(
        `Break-even ROAS ≈ ${breakEvenRoas.toFixed(2)} (sale ÷ contribution before ads). A campaign below that ROAS loses money on this SKU even if revenue looks healthy. You can spend up to ${formatUsd(maxAdSpend)} in ads and still break even.`,
      );
    } else {
      steps.push(
        "Contribution before ads is zero or negative — ads cannot break even at this price. Raise the price or cut base/shipping/fees first.",
      );
    }

    return {
      platformFees,
      contributionBeforeAds,
      ads,
      net,
      marginPct,
      breakEvenRoas,
      maxAdSpend,
      steps,
    };
  }, [
    baseCost,
    shipping,
    salePrice,
    feePct,
    feeFixed,
    platform,
    adMode,
    adSpend,
    roas,
  ]);

  function clearInputs() {
    setBaseCost("");
    setShipping("");
    setSalePrice("");
    applyPlatform("etsy");
    setAdSpend("");
    setRoas("");
  }

  return (
    <div className="space-y-6">
      <ToolPanel title="Print-on-demand unit" onClear={clearInputs}>
        <div className="mb-4 flex flex-wrap gap-2">
          {(Object.keys(PLATFORM_DEFAULTS) as Platform[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPlatform(key)}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                platform === key
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              {PLATFORM_DEFAULTS[key].label}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <FinanceField label="Base product cost ($)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={baseCost}
              onChange={(e) => setBaseCost(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Shipping cost ($)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={shipping}
              onChange={(e) => setShipping(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Sale price ($)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={salePrice}
              onChange={(e) => setSalePrice(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Platform fee (%)">
            <input
              type="number"
              min={0}
              step={0.1}
              value={feePct}
              onChange={(e) => setFeePct(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Fixed fee per order ($)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={feeFixed}
              onChange={(e) => setFeeFixed(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
        </div>
        <p className="mt-2 text-xs text-zinc-500">
          {PLATFORM_DEFAULTS[platform].note} Override the percent if your
          category or payment method differs.
        </p>
      </ToolPanel>

      <ToolPanel title="Optional ads">
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAdMode("spend")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              adMode === "spend"
                ? "bg-indigo-600 text-white"
                : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            Ad spend per sale
          </button>
          <button
            type="button"
            onClick={() => setAdMode("roas")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              adMode === "roas"
                ? "bg-indigo-600 text-white"
                : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            ROAS
          </button>
        </div>
        {adMode === "spend" ? (
          <FinanceField label="Ad spend per unit ($)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={adSpend}
              onChange={(e) => setAdSpend(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
        ) : (
          <FinanceField label="ROAS (revenue ÷ ad spend)">
            <input
              type="number"
              min={0}
              step={0.1}
              value={roas}
              onChange={(e) => setRoas(e.target.value)}
              placeholder="e.g. 3 means $3 sales per $1 ads"
              className={financeInputClass}
            />
          </FinanceField>
        )}
      </ToolPanel>

      {result && (
        <>
          <ResultHero
            label="Net profit per unit"
            value={formatUsd(result.net)}
            hint={`${formatPct(result.marginPct)} margin after product, shipping, fees, and ads`}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ResultStat
              label="Platform fees"
              value={formatUsd(result.platformFees)}
            />
            <ResultStat
              label="Before ads"
              value={formatUsd(result.contributionBeforeAds)}
            />
            <ResultStat label="Ads" value={formatUsd(result.ads)} />
            <ResultStat
              label="Break-even ROAS"
              value={
                result.breakEvenRoas !== null
                  ? result.breakEvenRoas.toFixed(2)
                  : "—"
              }
            />
          </div>
          <StepsList steps={result.steps} />
          <FinanceDisclaimer>
            ROAS is revenue divided by ad spend, not profit. A 3.0 ROAS can
            still lose money on a thin POD tee. Returns, reprints, and
            marketplace taxes are not modeled.
          </FinanceDisclaimer>
        </>
      )}
    </div>
  );
}
