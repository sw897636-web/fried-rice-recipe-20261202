import { mkdirSync, writeFileSync } from "node:fs";

// One complete fried rice recipe, written as a constant string.
// Deterministic: no randomness, no clock, no environment, no network.
// Output is 991 characters of pure ASCII, inside the 1-1000 gate.
const RECIPE = `SMOKY GARLIC-SHRIMP FRIED RICE (300g day-old rice). SAUCE: 1 tbsp soy, 1 tsp each fish sauce, sugar, sesame oil. PROTEIN: 2 Chinese sausages (60g), sliced. VEG: 80g peas; 3 spring onions, whites/greens apart. EGG: 2 eggs, beaten, unsalted - sauce carries the salt. AROMATICS: 6 garlic cloves, chopped; 1 tsp ginger, minced. Wok max heat till smoking; off heat. 2 tbsp oil, garlic, 1 tsp shrimp paste; 45 sec till brick-red - that's the upgrade. Scoop half out as chips. Heat on high. Sausage 1 min till fat runs. Push aside; scramble egg 30 sec. Peas, onion whites, 30 sec. Rice in, break clumps, spread thin. Rest 45 sec till it crackles. Sauce round the edge; toss 1 min till glossy. Off heat: greens, ginger, chips. VARIATIONS: (1) Kimchi: 100g kimchi, 1 tsp gochujang. (2) Pineapple: peas out, 100g pineapple, 2 tbsp cashews last. TIPS: (1) Day-old rice, clumps broken - separate grains. (2) Smoking wok, garlic off heat - never burns. (3) 45-sec rest chars the base: smoky, never soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
