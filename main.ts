import { mkdirSync, writeFileSync } from "node:fs";

// The rule: debug what actually ran — print real inputs, state, and config at the failure point, because most bugs are assumptions that were never true.
const line =
  "Debug the code that ran, not the code you meant to write: print the actual inputs, state, and config at the failure point, because most bugs are an assumption that was never true.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
