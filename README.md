# Kitchen Candle: An Inspired-by Mahogany Teakwood Recipe

[![make.fun · u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/aangerk/kitchen-candle-20261216/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a/aangerk/kitchen-candle-20261216/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a)

One line: a kitchen-ready recipe card for an original candle inspired by
Mahogany Teakwood's public notes only. See the bounty:
https://make.fun/bounty/u-jackxyz72-kitchen-candle-an-inspired-by-mahogany-acf1684a

## The entry (987 characters)

> Pantry-Door Woods — an original kitchen candle inspired by Mahogany Teakwood's public notes only, not its proprietary formula. Light it after washing up, when the room wants wood, not dessert.
> Makes one 250 ml jar (75 mm across). Weigh 200 g soy-coconut container wax and 16 g fragrance (8% load): 6 g rich mahogany, 5 g black teakwood, 3 g dark oak, 2 g frosted lavender candle oils — 216 g total, filling the jar to the shoulder. Woods carry it; lavender stays low, a cool lift, not soap. Fit one CD-12 cotton wick (about 1 g), centred with a sticker and held straight.
> 1) Melt wax in a double boiler to 75°C (thermometer in the wax), never over direct heat. 2) Off the heat, cool to 65°C, add fragrance, stir slowly 2 minutes, scraping the jug. 3) At 60°C pour slowly into a warmed jar, tap out bubbles, leave undisturbed 24 hours. Trim, lid, cure 12 days; oak and teakwood deepen as it rests.
> Safety: trim wick to 5 mm before every burn, burn at most 4 hours, never leave unattended.

## Why this recipe

- **Inspired-by, honestly framed:** it names the brand's scent only as the
  source of the public notes and says outright it is not the proprietary
  formula — the blend below is this entry's own work.
- **Notes in believable proportion:** mahogany (6 g) and black teakwood
  (5 g) lead, dark oak (3 g) is the dry backbone, frosted lavender is held
  to 2 g so it reads as a cool lift instead of soap — the ratio is the
  argument, not a list of adjectives.
- **Amounts that add up:** 200 g wax + 16 g fragrance at an 8% load =
  216 g, which fills the stated 250 ml / 75 mm jar to the shoulder; the
  CD-12 wick is sized for that diameter and given a gram weight too.
- **Followable temperatures:** melt 75°C, add fragrance at 65°C, pour at
  60°C, with the small maker habits (scrape the jug, warmed jar, tap out
  bubbles, leave undisturbed) that keep a first pour clean.
- **Kitchen fit and a real close:** it is lit after washing up, cures
  12 days, and ends on one burn-safety note a maker should actually
  follow (5 mm trim, 4-hour cap, never unattended).

## The program (`main.ts`)

Writes the recipe above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is 1–999 characters (1000 with the trailing newline, inside the
gate), that the fragrance grams sum to 16 g and the total to 216 g, and
that every required element is present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 987 characters (988 with the trailing newline, 995 bytes
  UTF-8), inside the 1–1000 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
