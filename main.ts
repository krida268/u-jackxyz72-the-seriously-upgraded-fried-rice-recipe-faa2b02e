// The Seriously Upgraded Fried Rice Recipe — make.fun entry program.
// Writes one complete fried rice recipe (<=1000 chars) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `GOLDEN SALTED-EGG FRIED RICE (2 servings)
Sauce: 1 tbsp fish sauce, 1 tsp soy, 1 tsp sugar, 1/2 tsp white pepper.
Need: 3 cups cold day-old rice; 2 salted yolks; 2 eggs beaten; 60 g lap cheong diced; 80 g peas; 3 scallions, whites minced, greens sliced; 3 garlic minced; 2 tbsp oil; 1 tsp chili crisp.
1. Mash yolks + 1 tbsp oil. Wok high 1 min to first smoke; fry sausage 1 min till fat runs, edges crisp. Out.
2. Same wok: rest of oil, eggs in, scramble 20 sec to ribbons; push aside.
3. Garlic + scallion whites 15 sec. Rice in: press flat 30 sec, toss 2 min, break clumps.
4. Yolk paste over rice; toss 1 min till grains turn golden, sandy, rich. Peas, sauce, sausage back; toss 1 min. Off heat: greens + chili crisp.
Variations: (a) 100 g prawns seared 1 min, no sausage. (b) veggie: 100 g mushrooms fried dry + 1 tsp mushroom soy.
Tips: separate grains — cold rice, clumps broken by hand. Smoky — wok at first smoke, uncrowded. Never soggy — sauce last, round hot wok wall, not onto rice.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
