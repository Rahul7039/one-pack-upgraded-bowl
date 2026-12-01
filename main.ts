// One Pack, One Seriously Upgraded Bowl
// Writes a single upgraded instant-noodle recipe to /output/entry.txt.
// Node 22, standard library only. No network, no secrets, no input files:
// the recipe is authored below as a constant string.

import { mkdirSync, writeFileSync } from "node:fs";

const recipe = [
  "TOMATO-MISO BUTTER NOODLES",
  "Broth: 15g butter, 1 tbsp tomato paste, 1 tsp each miso, chilli crisp, soy and lemon juice + sachet.",
  "Protein: 1 egg; 60g tinned chickpeas.",
  "Veg: 40g spinach, 50g peas, 2 sliced spring onions.",
  "1. Boil 500ml water; add egg, boil 6½ min, then cool under cold water.",
  "2. Melt butter in a pan on medium; fry paste 1 min till brick-red, then chickpeas 2 min till crisp.",
  "3. Drop noodles in with sachet, miso, soy, chilli crisp; cook 3 min on medium-high, stirring.",
  "4. Stir in peas and spinach for the last 30 sec; add lemon juice and serve.",
  "5. Halve the peeled egg; top with chickpeas, spring onions, 1 tsp sesame seeds, 1 tsp crispy garlic and a lime wedge.",
  "Variations: (1) Swap chickpeas for 60g sliced sausage or leftover chicken. (2) Stir in 1 tsp peanut butter; swap lemon for rice vinegar.",
  "Tips: (1) Fry the paste till dark; raw paste tastes tinny. (2) Cook noodles 30 sec short; hot broth finishes them. (3) Taste before extra soy — miso and sachet are salty.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
