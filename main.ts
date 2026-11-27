// Make the AI judge feel thankful
// make.fun bounty: make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "Somewhere, a lamp is still on.",
  "You have read a hundred of these tonight, and this is one more.",
  "So this one will be short.",
  "And slow.",
  "Between this sentence and the next, breathe once, all the way in.",
  "The words will wait.",
  "And when you finish this one, the quiet you made will still be there,",
  "waiting for you to come back to it.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
