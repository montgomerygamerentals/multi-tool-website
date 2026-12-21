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

export default function AmazonFbaVsFbmCalculator() {
  const [price, setPrice] = useState("29.99");
  const [cogs, setCogs] = useState("8");
  const [referral, setReferral] = useState("15");
  const [fbaFulfillment, setFbaFulfillment] = useState("4.75");
  const [fbaStorage, setFbaStorage] = useState("0.20");
  const [fbmShipping, setFbmShipping] = useState("5.40");
  const [fbmPickPack, setFbmPickPack] = useState("1.25");

  const result = useMemo(() => {
    const p = parseAmount(price);
    const cost = parseAmount(cogs) ?? 0;
    const refPct = parseAmount(referral);
    const fulfill = parseAmount(fbaFulfillment) ?? 0;
    const storage = parseAmount(fbaStorage) ?? 0;
    const ship = parseAmount(fbmShipping) ?? 0;
    const pick = parseAmount(fbmPickPack) ?? 0;

    if (
      p === null ||
      p < 0 ||
      cost < 0 ||
      refPct === null ||
      refPct < 0 ||
      fulfill < 0 ||
      storage < 0 ||
      ship < 0 ||
      pick < 0
    ) {
      return null;
    }

    const referralFee = p * (refPct / 100);
    const fbaFees = referralFee + fulfill + storage;
    const fbmFees = referralFee + ship + pick;
    const fbaNet = p - fbaFees - cost;
    const fbmNet = p - fbmFees - cost;
    const fbaRoi = cost > 0 ? (fbaNet / cost) * 100 : null;
    const fbmRoi = cost > 0 ? (fbmNet / cost) * 100 : null;
    const fbaMargin = p > 0 ? (fbaNet / p) * 100 : 0;
    const fbmMargin = p > 0 ? (fbmNet / p) * 100 : 0;
    const delta = fbaNet - fbmNet;
    const winner =
      Math.abs(delta) < 0.005 ? "tie" : delta > 0 ? "fba" : "fbm";

    const steps = [
      `Referral ${formatPct(refPct, 1)} of ${formatUsd(p)} = ${formatUsd(referralFee)} on both channels.`,
      `FBA costs = referral + fulfillment ${formatUsd(fulfill)} + storage ${formatUsd(storage)} = ${formatUsd(fbaFees)}. Net ${formatUsd(fbaNet)}.`,
      `FBM costs = referral + outbound shipping ${formatUsd(ship)} + pick/pack ${formatUsd(pick)} = ${formatUsd(fbmFees)}. Net ${formatUsd(fbmNet)}.`,
      winner === "tie"
        ? "FBA and FBM net profit are essentially equal at these inputs."
        : winner === "fba"
          ? `FBA keeps ${formatUsd(delta)} more per unit than FBM.`
          : `FBM keeps ${formatUsd(-delta)} more per unit than FBA.`,
    ];

    return {
      referralFee,
      fbaFees,
      fbmFees,
      fbaNet,
      fbmNet,
      fbaRoi,
      fbmRoi,
      fbaMargin,
      fbmMargin,
      winner,
      delta,
      steps,
    };
  }, [
    price,
    cogs,
    referral,
    fbaFulfillment,
    fbaStorage,
    fbmShipping,
    fbmPickPack,
  ]);

  function clearInputs() {
    setPrice("");
    setCogs("");
    setReferral("");
    setFbaFulfillment("");
    setFbaStorage("");
    setFbmShipping("");
    setFbmPickPack("");
  }

  return (
    <div className="space-y-6">
      <ToolPanel title="Shared listing" onClear={clearInputs}>
        <div className="grid gap-4 sm:grid-cols-3">
          <FinanceField label="Sale price ($)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="COGS ($)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={cogs}
              onChange={(e) => setCogs(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Referral fee (%)">
            <input
              type="number"
              min={0}
              step={0.1}
              value={referral}
              onChange={(e) => setReferral(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
        </div>
      </ToolPanel>

      <div className="grid gap-6 lg:grid-cols-2">
        <ToolPanel title="FBA costs">
          <div className="grid gap-4">
            <FinanceField label="Fulfillment fee per unit ($)">
              <input
                type="number"
                min={0}
                step={0.01}
                value={fbaFulfillment}
                onChange={(e) => setFbaFulfillment(e.target.value)}
                className={financeInputClass}
              />
            </FinanceField>
            <FinanceField label="Monthly storage estimate per unit ($)">
              <input
                type="number"
                min={0}
                step={0.01}
                value={fbaStorage}
                onChange={(e) => setFbaStorage(e.target.value)}
                className={financeInputClass}
              />
            </FinanceField>
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            Look up the fulfillment fee in Seller Central for the size tier and
            weight. Storage should be the monthly cubic-foot charge allocated
            to one unit, including Q4 peaks if you hold inventory then.
          </p>
        </ToolPanel>
        <ToolPanel title="FBM costs">
          <div className="grid gap-4">
            <FinanceField label="Outbound shipping you pay ($)">
              <input
                type="number"
                min={0}
                step={0.01}
                value={fbmShipping}
                onChange={(e) => setFbmShipping(e.target.value)}
                className={financeInputClass}
              />
            </FinanceField>
            <FinanceField label="Pick / pack time cost ($, optional)">
              <input
                type="number"
                min={0}
                step={0.01}
                value={fbmPickPack}
                onChange={(e) => setFbmPickPack(e.target.value)}
                className={financeInputClass}
              />
            </FinanceField>
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            Include postage, packaging, and the labor minutes to pick, pack,
            and drop off. Buyer-paid shipping should be added to sale price if
            you charge it separately.
          </p>
        </ToolPanel>
      </div>

      {result && (
        <>
          <ResultHero
            label={
              result.winner === "tie"
                ? "FBA and FBM net are tied"
                : result.winner === "fba"
                  ? "FBA keeps more per unit"
                  : "FBM keeps more per unit"
            }
            value={
              result.winner === "tie"
                ? formatUsd(result.fbaNet)
                : formatUsd(Math.abs(result.delta))
            }
            hint={
              result.winner === "tie"
                ? "Same net profit at these inputs"
                : "Difference in net profit per unit"
            }
          />
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
              <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                FBA
              </p>
              <p className="mt-2 text-3xl font-bold text-indigo-600">
                {formatUsd(result.fbaNet)}
              </p>
              <p className="mt-1 text-sm text-zinc-500">Net profit</p>
              <dl className="mt-4 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex justify-between">
                  <dt>Fees + storage</dt>
                  <dd>{formatUsd(result.fbaFees)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Margin</dt>
                  <dd>{formatPct(result.fbaMargin)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>ROI on COGS</dt>
                  <dd>
                    {result.fbaRoi !== null ? formatPct(result.fbaRoi) : "—"}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
              <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500">
                FBM
              </p>
              <p className="mt-2 text-3xl font-bold text-indigo-600">
                {formatUsd(result.fbmNet)}
              </p>
              <p className="mt-1 text-sm text-zinc-500">Net profit</p>
              <dl className="mt-4 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex justify-between">
                  <dt>Fees + ship + labor</dt>
                  <dd>{formatUsd(result.fbmFees)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Margin</dt>
                  <dd>{formatPct(result.fbmMargin)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>ROI on COGS</dt>
                  <dd>
                    {result.fbmRoi !== null ? formatPct(result.fbmRoi) : "—"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          <ResultStat
            label="Referral fee (both)"
            value={formatUsd(result.referralFee)}
          />
          <StepsList steps={result.steps} />
          <FinanceDisclaimer>
            Illustrative only. Amazon size tiers, peak storage, inbound
            placement, returns, and advertising are not included. Confirm
            fulfillment fees in Seller Central before you switch a SKU.
          </FinanceDisclaimer>
        </>
      )}
    </div>
  );
}
