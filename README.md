# protein-pizza-pitch — a short pitch for the 1 kg high-protein pizza

[![make.fun · u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/Urdemonlord/protein-pizza-pitch/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/Urdemonlord/protein-pizza-pitch/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

A short pitch for a 1 kg high-protein pizza. `main.ts` writes the text to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (449 characters, inside the 1-600 limit),
deterministically. Every protein carrier is named with its grams, the total
and per-slice protein are stated, and the bake stays practical: no yeast, no
rising, a home oven at 220C for 15 minutes, shop-bought rotisserie chicken.

## The text

```
One kilo of pizza, about 130 grams of protein, zero diet-food sadness. Mix 200g Greek yogurt with 200g flour, no yeast, no rising, and roll it out. Top with garlicky tomato sauce, 180g shredded rotisserie chicken, 150g mozzarella, peppers and basil. Fifteen minutes in a home oven at 220°C and it comes out golden and chewy, edges crisp, cheese pulling in strings. Eight slices, around 16g of protein in each. Pizza night that actually fills you up.
```

## Protein math

Conservative per-100g values, ingredients sum to exactly 1,000g:
200g Greek yogurt 20g + 200g flour 20g + 150g mozzarella 33g + 180g
chicken 54g + sauce and veg ~3g = ~130g protein in the whole pizza,
~16g per slice of 8.

## Files

- `main.ts` — the entrypoint, writes `entry.txt`.
