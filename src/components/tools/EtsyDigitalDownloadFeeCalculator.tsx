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

const LISTING_FEE = 0.2;
const TRANSACTION_RATE = 0.065;
const PROCESSING_RATE = 0.03;
const PROCESSING_FIXED = 0.25;
const OFFSITE_CAP = 100;

type OffsiteMode = "0" | "12" | "15";

function etsyFees(price: number, offsiteRate: number) {
  const listing = LISTING_FEE;
  const transaction = price * TRANSACTION_RATE;
  const processing = price * PROCESSING_RATE + PROCESSING_FIXED;
  const offsiteUncapped = price * offsiteRate;
  const offsite = Math.min(offsiteUncapped, OFFSITE_CAP);
  const total = listing + transaction + processing + offsite;
  return { listing, transaction, processing, offsite, total };
}

/** Solve listing price so (price − fees − cost) / price ≈ target margin. */
function priceForTargetMargin(
  cost: number,
  offsiteRate: number,
  targetMargin: number,
): number | null {
  if (!(targetMargin >= 0) || targetMargin >= 1) return null;

  const variable = TRANSACTION_RATE + PROCESSING_RATE + offsiteRate;
  const denom = 1 - variable - targetMargin;
  if (denom <= 0) return null;

  const uncapped =
    (LISTING_FEE + PROCESSING_FIXED + cost) / denom;
  if (uncapped * offsiteRate <= OFFSITE_CAP + 1e-9) {
    return uncapped > 0 ? uncapped : null;
  }

  // Ads fee is capped at $100 — treat it as a fixed cost.
  const denomCapped = 1 - TRANSACTION_RATE - PROCESSING_RATE - targetMargin;
  if (denomCapped <= 0) return null;
  const capped =
    (LISTING_FEE + PROCESSING_FIXED + OFFSITE_CAP + cost) / denomCapped;
  return capped > 0 ? capped : null;
}

export default function EtsyDigitalDownloadFeeCalculator() {
  const [price, setPrice] = useState("12");
  const [cost, setCost] = useState("0");
  const [offsite, setOffsite] = useState<OffsiteMode>("0");
  const [targetMargin, setTargetMargin] = useState("50");

  const result = useMemo(() => {
    const p = parseAmount(price);
    const c = parseAmount(cost) ?? 0;
    const m = parseAmount(targetMargin);
    if (p === null || p < 0 || c < 0) return null;

    const offsiteRate = Number(offsite) / 100;
    const fees = etsyFees(p, offsiteRate);
    const net = p - fees.total - c;
    const marginPct = p > 0 ? (net / p) * 100 : 0;
    const organic = etsyFees(p, 0);
    const organicNet = p - organic.total - c;

    const target =
      m !== null && m > 0 && m < 100
        ? priceForTargetMargin(c, offsiteRate, m / 100)
        : null;

    const steps = [
      "Digital downloads ship at $0 — Etsy still charges transaction and processing on the item price.",
      `Listing $${fees.listing.toFixed(2)} + transaction ${formatPct(TRANSACTION_RATE * 100, 1)} (${formatUsd(fees.transaction)}) + processing ${formatPct(PROCESSING_RATE * 100, 0)} + ${formatUsd(PROCESSING_FIXED)} (${formatUsd(fees.processing)}).`,
      offsiteRate > 0
        ? `Offsite Ads at ${formatPct(offsiteRate * 100, 0)} of the sale = ${formatUsd(fees.offsite)}${fees.offsite >= OFFSITE_CAP ? " (capped at $100)" : ""}.`
        : "Offsite Ads set to 0% — use this for organic or Etsy Ads sales that are not attributed to Offsite Ads.",
      `Total fees ${formatUsd(fees.total)}. Net = price − fees − product cost = ${formatUsd(net)}.`,
      `Margin on the listing price = ${formatPct(marginPct)}.`,
    ];

    if (target !== null) {
      steps.push(
        `To keep a ${formatPct(m ?? 0, 0)} margin after fees and cost, list near ${formatUsd(target)}.`,
      );
    }

    return {
      fees,
      net,
      marginPct,
      organicNet,
      target,
      steps,
    };
  }, [price, cost, offsite, targetMargin]);

  function clearInputs() {
    setPrice("");
    setCost("");
    setOffsite("0");
    setTargetMargin("");
  }

  return (
    <div className="space-y-6">
      <ToolPanel title="Digital listing" onClear={clearInputs}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FinanceField label="Digital price ($)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Your product cost ($, optional)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              placeholder="Design time, fonts, mockups"
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Target margin (%)">
            <input
              type="number"
              min={0}
              max={99}
              step={1}
              value={targetMargin}
              onChange={(e) => setTargetMargin(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <div>
            <p className="mb-1 block text-sm font-medium">Offsite Ads fee</p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["0", "0% (organic)"],
                  ["12", "12%"],
                  ["15", "15%"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setOffsite(value)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    offsite === value
                      ? "bg-indigo-600 text-white"
                      : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          Shipping is $0 for digital files. Default US fees as of 2026: $0.20
          listing, 6.5% transaction, 3% + $0.25 processing. Offsite Ads are
          typically 15% under $10k trailing sales and 12% above that, capped at
          $100 per order. Rates change — confirm in your Etsy Payments account.
        </p>
      </ToolPanel>

      {result && (
        <>
          <ResultHero
            label="Net profit"
            value={formatUsd(result.net)}
            hint={`${formatPct(result.marginPct)} margin after Etsy fees and your cost`}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ResultStat label="Listing fee" value={formatUsd(result.fees.listing)} />
            <ResultStat
              label="Transaction 6.5%"
              value={formatUsd(result.fees.transaction)}
            />
            <ResultStat
              label="Processing 3% + $0.25"
              value={formatUsd(result.fees.processing)}
            />
            <ResultStat
              label="Offsite Ads"
              value={formatUsd(result.fees.offsite)}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <ResultStat label="Total fees" value={formatUsd(result.fees.total)} />
            <ResultStat
              label="Organic net (0% ads)"
              value={formatUsd(result.organicNet)}
            />
            <ResultStat
              label="Price for target margin"
              value={
                result.target !== null ? formatUsd(result.target) : "—"
              }
            />
          </div>
          <StepsList steps={result.steps} />
          <FinanceDisclaimer>
            Planning estimate only. Currency conversion, VAT, regulatory
            operating fees, Etsy Ads, and Pattern are not included. Digital
            goods still pay listing renewal if a file sells more than once
            under Etsy&apos;s multi-quantity rules.
          </FinanceDisclaimer>
        </>
      )}
    </div>
  );
}
