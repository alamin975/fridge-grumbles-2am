import { mkdirSync, writeFileSync } from "node:fs";

// One-line complaint from a refrigerator at 2 AM (gate: 1-139 chars).
// Revised tighter: drop the scaffolding words, let the nine-day
// chicken carry the grudge and the last clause land the punchline.
const line =
  "Nine days I've kept that chicken alive, and at 2 AM you still " +
  "open me hoping a better life has moved in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
