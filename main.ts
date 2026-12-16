// Pantry-Door Woods — an original inspired-by Mahogany Teakwood kitchen
// candle recipe, built only from its public notes.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Pantry-Door Woods — an original kitchen candle inspired by Mahogany Teakwood's public notes only, not its proprietary formula. Light it after washing up, when the room wants wood, not dessert.
Makes one 250 ml jar (75 mm across). Weigh 200 g soy-coconut container wax and 16 g fragrance (8% load): 6 g rich mahogany, 5 g black teakwood, 3 g dark oak, 2 g frosted lavender candle oils — 216 g total, filling the jar to the shoulder. Woods carry it; lavender stays low, a cool lift, not soap. Fit one CD-12 cotton wick (about 1 g), centred with a sticker and held straight.
1) Melt wax in a double boiler to 75°C (thermometer in the wax), never over direct heat. 2) Off the heat, cool to 65°C, add fragrance, stir slowly 2 minutes, scraping the jug. 3) At 60°C pour slowly into a warmed jar, tap out bubbles, leave undisturbed 24 hours. Trim, lid, cure 12 days; oak and teakwood deepen as it rests.
Safety: trim wick to 5 mm before every burn, burn at most 4 hours, never leave unattended.`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  // +1 for the trailing newline written to entry.txt, still inside the gate.
  if (chars < 1 || chars + 1 > 1000) throw new Error(`gate: ${chars} chars, need 1-999`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // The blend must add up: 6+5+3+2 = 16 g fragrance; 200+16 = 216 g total.
  if (6 + 5 + 3 + 2 !== 16 || 200 + 16 !== 216) throw new Error("amounts do not add up");
  const required = [
    "public notes only, not its proprietary formula",
    "200 g soy-coconut container wax",
    "16 g fragrance (8% load)",
    "6 g rich mahogany",
    "5 g black teakwood",
    "3 g dark oak",
    "2 g frosted lavender",
    "216 g total",
    "CD-12 cotton wick (about 1 g)",
    "double boiler to 75°C",
    "cool to 65°C",
    "stir slowly 2 minutes",
    "At 60°C pour slowly",
    "cure 12 days",
    "Safety: trim wick to 5 mm",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
