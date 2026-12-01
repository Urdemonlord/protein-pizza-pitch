import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pitch for the 1 kg high-protein pizza: every protein carrier named with
// its grams, total and per-slice protein stated, and the bake kept to a home
// oven, shop-bought rotisserie chicken, no yeast and no rising.
// Protein math (conservative per-100g values): 200g Greek yogurt 20g +
// 200g flour 20g + 150g mozzarella 33g + 180g chicken 54g + sauce/veg ~3g
// = ~130g in the whole kilo (1000g of ingredients), ~16g per slice of 8.
const text =
  "One kilo of pizza, about 130 grams of protein, zero diet-food sadness. Mix 200g Greek yogurt with 200g flour, no yeast, no rising, and roll it out. Top with garlicky tomato sauce, 180g shredded rotisserie chicken, 150g mozzarella, peppers and basil. Fifteen minutes in a home oven at 220°C and it comes out golden and chewy, edges crisp, cheese pulling in strings. Eight slices, around 16g of protein in each. Pizza night that actually fills you up.";

const codePoints = [...text].length;
if (codePoints < 1 || codePoints > 600) {
  throw new Error(`entry.txt must be 1-600 characters, got ${codePoints}`);
}
// The gate counts code points, not bytes: the ° in 220°C is one code point
// but two UTF-8 bytes, so a byte count would overstate the length by one.
// The gate also refuses whitespace-only text, which the length check alone
// would let through, so reject a pitch that is blank once trimmed.
if (text.trim().length === 0) {
  throw new Error("entry.txt must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
