import { mkdirSync, writeFileSync } from "node:fs";

// One-line programmer horoscope: reads like a real star-sign forecast
// until the last few words. 1-159 characters, second person, no setup
// followed by an explainer.
// Entry is 126 characters: inside the 1-159 gate, single line, no trailing newline.
const line =
  "This week, Saturn enters your sprint: an old bug returns wearing a new error message, and your manager will call it a feature.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
