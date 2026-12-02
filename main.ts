import { mkdirSync, writeFileSync } from "node:fs";

// One complete fried rice recipe, written as a constant string.
// Deterministic: no randomness, no clock, no environment, no network.
// Output is 990 characters of pure ASCII, inside the 1-1000 gate.
const RECIPE = `SMOKY GARLIC-OIL FRIED RICE (300g cold day-old rice).

SAUCE: 1 tbsp soy, 1 tsp fish sauce, 1 tsp shrimp paste, 1 tsp sugar, 1 tsp sesame oil.
PROTEIN: 2 Chinese sausages (60g), sliced.
VEG: 80g peas; 3 spring onions, whites/greens apart.
EGG: 2 eggs, beaten, salted.
AROMATICS: 6 garlic cloves; 1 tsp grated ginger.

Wok on highest heat till smoking, 1 min. Add 2 tbsp oil and garlic; fry 30 sec till gold - this charred garlic oil is the upgrade.
Fry sausage 1 min till fat runs. Push aside; scramble egg 30 sec. Add peas, onion whites, 30 sec. Add rice, break clumps, spread thin. Rest 45 sec untouched till it crackles. Sauce round the edge; toss 1 min till grains glisten. Off heat, fold in greens, ginger, garlic chips.

VARIATIONS: (1) Kimchi: swap in 100g kimchi and 1 tsp gochujang. (2) Pineapple: swap peas for 100g pineapple, cashews at the end.

TIPS: (1) Cold day-old rice only. (2) Wok smoking hot before oil. (3) The 45-sec rest is the wok hei - separate, smoky, never soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
