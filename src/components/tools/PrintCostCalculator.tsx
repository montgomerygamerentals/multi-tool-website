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

export default function PrintCostCalculator() {
  const [filamentG, setFilamentG] = useState("48");
  const [spoolPrice, setSpoolPrice] = useState("22");
  const [spoolG, setSpoolG] = useState("1000");
  const [hours, setHours] = useState("3.5");
  const [kwhRate, setKwhRate] = useState("0.16");
  const [watts, setWatts] = useState("120");
  const [depreciation, setDepreciation] = useState("0.15");
  const [failRate, setFailRate] = useState("8");
  const [marketplace, setMarketplace] = useState("11");
  const [targetMargin, setTargetMargin] = useState("40");
  const [salePrice, setSalePrice] = useState("");

  const result = useMemo(() => {
    const grams = parseAmount(filamentG);
    const spool = parseAmount(spoolPrice);
    const spoolWeight = parseAmount(spoolG);
    const printHours = parseAmount(hours);
    const rate = parseAmount(kwhRate);
    const wattage = parseAmount(watts);
    const dep = parseAmount(depreciation) ?? 0;
    const fail = parseAmount(failRate) ?? 0;
    const feePct = parseAmount(marketplace) ?? 0;
    const marginPct = parseAmount(targetMargin);
    const listed = parseAmount(salePrice);

    if (
      grams === null ||
      grams < 0 ||
      spool === null ||
      spool < 0 ||
      spoolWeight === null ||
      spoolWeight <= 0 ||
      printHours === null ||
      printHours < 0 ||
      rate === null ||
      rate < 0 ||
      wattage === null ||
      wattage < 0 ||
      dep < 0 ||
      fail < 0 ||
      fail >= 100 ||
      feePct < 0 ||
      feePct >= 100
    ) {
      return null;
    }

    const material = (grams / spoolWeight) * spool;
    const kwh = printHours * (wattage / 1000);
    const electricity = kwh * rate;
    const machine = printHours * dep;
    const direct = material + electricity + machine;
    const failureAdjusted = direct / (1 - fail / 100);

    const fee = feePct / 100;
    const margin = marginPct !== null ? marginPct / 100 : null;
    let suggested: number | null = null;
    if (margin !== null && margin >= 0 && margin < 1 && 1 - fee - margin > 0) {
      suggested = failureAdjusted / (1 - fee - margin);
    }

    const price = listed !== null && listed >= 0 ? listed : suggested;
    let profit: number | null = null;
    let netAfterFees: number | null = null;
    if (price !== null && price >= 0) {
      netAfterFees = price * (1 - fee);
      profit = netAfterFees - failureAdjusted;
    }

    const steps = [
      `Material = (${grams} g ÷ ${spoolWeight} g) × ${formatUsd(spool)} = ${formatUsd(material)}.`,
      `Electricity = ${printHours} h × ${wattage} W ÷ 1000 × ${formatUsd(rate)}/kWh = ${kwh.toFixed(3)} kWh × ${formatUsd(rate)} = ${formatUsd(electricity)}.`,
      dep > 0
        ? `Printer wear ≈ ${printHours} h × ${formatUsd(dep)}/h = ${formatUsd(machine)}.`
        : "Depreciation left at $0 — add a per-hour amount if you want nozzle, bed, and machine wear in the cost.",
      `Direct cost ${formatUsd(direct)}. Failure rate ${formatPct(fail, 1)} spreads failed prints across keepers: ${formatUsd(direct)} ÷ (1 − ${fail / 100}) = ${formatUsd(failureAdjusted)}.`,
    ];

    if (suggested !== null) {
      steps.push(
        `Suggested price so marketplace fee ${formatPct(feePct, 1)} and target margin ${formatPct(marginPct ?? 0, 0)} both fit: ${formatUsd(failureAdjusted)} ÷ (1 − ${fee} − ${margin}) = ${formatUsd(suggested)}.`,
      );
    }
    if (profit !== null && price !== null) {
      steps.push(
        `At ${formatUsd(price)}: fees ${formatUsd(price * fee)}, leftover after fees ${formatUsd(netAfterFees ?? 0)}, profit ${formatUsd(profit)}.`,
      );
    }

    return {
      material,
      electricity,
      machine,
      direct,
      failureAdjusted,
      suggested,
      price,
      profit,
      netAfterFees,
      kwh,
      steps,
    };
  }, [
    filamentG,
    spoolPrice,
    spoolG,
    hours,
    kwhRate,
    watts,
    depreciation,
    failRate,
    marketplace,
    targetMargin,
    salePrice,
  ]);

  function clearInputs() {
    setFilamentG("");
    setSpoolPrice("");
    setSpoolG("");
    setHours("");
    setKwhRate("");
    setWatts("");
    setDepreciation("");
    setFailRate("");
    setMarketplace("");
    setTargetMargin("");
    setSalePrice("");
  }

  return (
    <div className="space-y-6">
      <ToolPanel title="Filament and print job" onClear={clearInputs}>
        <div className="grid gap-4 sm:grid-cols-3">
          <FinanceField label="Filament used (grams)">
            <input
              type="number"
              min={0}
              step={0.1}
              value={filamentG}
              onChange={(e) => setFilamentG(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Spool price ($)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={spoolPrice}
              onChange={(e) => setSpoolPrice(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Spool weight (grams)">
            <input
              type="number"
              min={1}
              step={1}
              value={spoolG}
              onChange={(e) => setSpoolG(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Print time (hours)">
            <input
              type="number"
              min={0}
              step={0.1}
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Electricity ($ / kWh)">
            <input
              type="number"
              min={0}
              step={0.001}
              value={kwhRate}
              onChange={(e) => setKwhRate(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Printer wattage (W)">
            <input
              type="number"
              min={0}
              step={1}
              value={watts}
              onChange={(e) => setWatts(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
        </div>
      </ToolPanel>

      <ToolPanel title="Wear, failures, and selling">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FinanceField label="Depreciation ($ / hour, optional)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={depreciation}
              onChange={(e) => setDepreciation(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Failure rate (%)">
            <input
              type="number"
              min={0}
              max={99}
              step={0.5}
              value={failRate}
              onChange={(e) => setFailRate(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Marketplace fee (%)">
            <input
              type="number"
              min={0}
              max={99}
              step={0.1}
              value={marketplace}
              onChange={(e) => setMarketplace(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
          <FinanceField label="Target margin (%)">
            <input
              type="number"
              min={0}
              max={90}
              step={1}
              value={targetMargin}
              onChange={(e) => setTargetMargin(e.target.value)}
              className={financeInputClass}
            />
          </FinanceField>
        </div>
        <div className="mt-4 max-w-sm">
          <FinanceField label="Your sale price ($, optional)">
            <input
              type="number"
              min={0}
              step={0.01}
              value={salePrice}
              onChange={(e) => setSalePrice(e.target.value)}
              placeholder="Leave blank to use suggested price"
              className={financeInputClass}
            />
          </FinanceField>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          Marketplace fee is a blended percent (Etsy-like ~9.5–12% plus a
          buffer, or your own mix). Margin is profit ÷ selling price, not
          markup on cost. Failure rate is the share of prints you scrap.
        </p>
      </ToolPanel>

      {result && (
        <>
          <ResultHero
            label="Suggested selling price"
            value={
              result.suggested !== null ? formatUsd(result.suggested) : "—"
            }
            hint="Covers failure-adjusted cost, marketplace fee, and target margin"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ResultStat label="Material" value={formatUsd(result.material)} />
            <ResultStat
              label="Electricity"
              value={formatUsd(result.electricity)}
            />
            <ResultStat
              label="Direct cost"
              value={formatUsd(result.direct)}
            />
            <ResultStat
              label="Failure-adjusted cost"
              value={formatUsd(result.failureAdjusted)}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <ResultStat
              label="Price used"
              value={result.price !== null ? formatUsd(result.price) : "—"}
            />
            <ResultStat
              label="After marketplace fees"
              value={
                result.netAfterFees !== null
                  ? formatUsd(result.netAfterFees)
                  : "—"
              }
            />
            <ResultStat
              label="Profit"
              value={result.profit !== null ? formatUsd(result.profit) : "—"}
            />
          </div>
          <StepsList steps={result.steps} />
          <FinanceDisclaimer>
            Does not include packaging, labor to remove supports, failed first
            layers you already reprinted, or sales tax. Measure grams from the
            slicer (including supports and brim) and use your real kWh rate
            from the utility bill.
          </FinanceDisclaimer>
        </>
      )}
    </div>
  );
}
