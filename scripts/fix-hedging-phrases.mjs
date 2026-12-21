/**
 * One-shot content cleanup: replace vague hedging phrases in tool-guides.ts
 * with accurate copy. Run: node scripts/fix-hedging-phrases.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const path = join(root, "src/lib/tool-guides.ts");
let src = readFileSync(path, "utf8");
const before = src;

const replacements = [
  [
    `"Adjust colors or segment weights if the tool supports weighted slices."`,
    `"Names are equal slices — edit the list, optionally shuffle order, then click Spin."`,
  ],
  [
    `"Lists typically persist only for the current session in the browser unless the tool offers export or local save — check the on-page controls."`,
    `"The wheel list lives in this browser tab for the session. Copy names elsewhere if you need them later — there is no account sync."`,
  ],
  [
    `"Preview the output if the tool provides a side-by-side view."`,
    `"Choose quality when the format supports it, then convert and download the file from your browser."`,
  ],
  [
    `"Toggle holidays or notes sections if available."`,
    `"Confirm the month title and weekday headers look correct on the grid."`,
  ],
  [
    `"Select month, year, or layout preset shown on the page."`,
    `"Pick the year and month from the dropdowns when they are shown (fixed month pages skip this step)."`,
  ],
  [
    `"Enter measurements or body stats in the units shown (toggle ft/in vs metric if available)."`,
    `"Enter the numeric inputs in the units labeled on the form."`,
  ],
  [
    `"Select presets such as activity level, fee tier, or coat count."`,
    `"Adjust any dropdowns or extra numeric fields shown for this calculator."`,
  ],
  [
    `"Write down outputs with a margin buffer for waste, taxes, or medical variance."`,
    `"Review the calculated result and any step-by-step breakdown before you act on it."`,
  ],
  [
    `"Submit or live-update to refresh results."`,
    `"Results update as you change inputs — read the primary output and steps list."`,
  ],
  [
    `"Adjust quality if available, then convert."`,
    `"Set output format and quality, then convert."`,
  ],
  [
    `"adjust quality if available"`,
    `"adjust JPEG/WebP quality"`,
  ],
  [
    `"select margin vs markup if prompted."`,
    `"enter the known values for revenue, cost, margin, or markup."`,
  ],
  [
    `"Read the line equation if the tool provides it."`,
    `"Read the slope result and any line equation shown on the page."`,
  ],
  [
    `"side-only mode if available"`,
    `"the side length when using a square shortcut"`,
  ],
  [
    `"signed mode if available"`,
    `"two’s-complement signed interpretation when you need negative values"`,
  ],
  [
    `"pad left with zeros if prompted"`,
    `"pad with leading zeros to a fixed bit width when you need aligned bytes"`,
  ],
  [
    `"Choose encoding if prompted."`,
    `"Use the UTF-8 text encoding assumed by the converter."`,
  ],
  [
    `"pattern filters if available"`,
    `"optional length or pattern filters when shown"`,
  ],
  [
    `"if the tool supports fixed tokens"`,
    `"when you lock individual words in the generator"`,
  ],
  [
    `"advanced filters if available"`,
    `"style or origin filters shown on the page"`,
  ],
  [
    `"array wrapping options if available"`,
    `"object/array shaping options shown after parse"`,
  ],
  [
    `"Unless a separate business-day mode is shown on the page. For weekdays-only math, use a business-day calculator if available."`,
    `"This tool counts all calendar days, including weekends and holidays."`,
  ],
  [
    `"Are business days supported?",
        answer:
          "This tool counts all calendar days unless a separate business-day mode is shown on the page. For weekdays-only math, use a business-day calculator if available."`,
    `"Are business days supported?",
        answer:
          "No. This tool counts all calendar days, including weekends and holidays."`,
  ],
];

let count = 0;
for (const [from, to] of replacements) {
  if (src.includes(from)) {
    const next = src.split(from).join(to);
    const times = src.split(from).length - 1;
    src = next;
    count += times;
    console.log(`Replaced ${times}×: ${from.slice(0, 60)}…`);
  }
}

if (src === before) {
  console.log("No changes made.");
} else {
  writeFileSync(path, src);
  console.log(`Wrote ${path} (${count} edits).`);
}

const leftover = [
  "if the tool supports",
  "if the tool provides",
  "if available",
  "if prompted",
  "Preview the output if",
  "Select presets such as",
  "typically persist",
  "unless the tool offers",
  "check the on-page controls",
];
for (const p of leftover) {
  const n = src.split(p).length - 1;
  if (n) console.log(`LEFTOVER ${n}×: ${p}`);
}
