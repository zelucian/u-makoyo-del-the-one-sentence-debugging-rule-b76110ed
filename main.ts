import { mkdirSync, writeFileSync } from "node:fs";

// When an error surprises you, your mental model and the running program have already diverged.
// Tracing values that were really passed in exposes that gap faster than rereading intentions.
// A quick dump of local state, arguments, and loaded settings turns guesswork into evidence.
// Most defects hide inside something taken for granted that the environment never actually provided.
// Checking reality first shrinks the search space before deeper changes get attempted.
const line =
  "Debug the code that ran, not the code you meant to write: print the actual inputs, state, and config at the failure point, because most bugs are an assumption that was never true.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
