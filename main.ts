// Midnight Honey-Butter Crunch Toast — entry for make.fun's
// "The Midnight Toast Recipe Contest"
// (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226).
// One slice of bread, four ordinary pantry ingredients, ready in 3 minutes.
// The program writes the recipe text to /output/entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The recipe, exactly as judged: 599 characters, one slice of bread,
// four pantry ingredients (salted butter, honey, cinnamon, flaky sea salt),
// quick steps, and a caramelised-honey twist at the end.
const RECIPE = `Midnight Honey-Butter Crunch Toast

Take one thick slice of white bread. Butter it edge to edge with salted butter, drizzle with a spoonful of honey, and dust with a pinch of cinnamon. Lay it butter-side down in a dry pan over medium heat for 2 minutes, until the edges turn golden and crisp. Flip, toast the bare side for 30 seconds, then finish with a pinch of flaky sea salt. The twist: the honey caramelises under the butter into a crackly golden glaze, so every bite is crunchy outside, soft inside, sweet, then salty. No oven, no mess - ready in 3 minutes, straight from the pan to your plate.`;

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", RECIPE, { encoding: "utf8", mode: 0o644 });

// Pin the permissions explicitly: a restrictive umask must not leave the
// output unreadable to the grader.
chmodSync("/output", 0o755);
chmodSync("/output/entry.txt", 0o644);

console.log(`Wrote /output/entry.txt (${RECIPE.length} characters).`);
