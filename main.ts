import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Brown Butter Maple Brioche Donuts — makes 12

Dough: 500g bread flour, 80g caster sugar, 8g instant yeast, 10g fine salt, 2 eggs (100g), 120g whole milk, 60g browned butter, 1 tsp vanilla extract.
Glaze: 120g icing sugar, 40g pure maple syrup, 15g browned butter, 1 tbsp milk, pinch of flaky salt.

1. Whisk flour, sugar, yeast and salt. Add eggs, milk and vanilla; knead 8 min until shaggy. Add browned butter, cooled to 40°C so it will not kill the yeast; knead 6 min until smooth and elastic. Rest 10 min.
2. Proof 60 min at 26°C until doubled. Roll to 12mm thick; cut 12 rings (8cm cutter, 3cm hole). Rest 10 min.
3. Proof 35 min at 26°C until puffy. Heat 2L neutral oil to 175°C; fry in batches of 3 so the oil stays hot, 90 seconds per side, until deep golden. Drain 2 min on a rack.
4. Whisk glaze ingredients until smooth. Dip donut tops while warm; rest 10 min to set. Eat the same day.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${RECIPE.length} characters)`);
