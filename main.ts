import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Quick Fix, Three Days Later — one status line, 1 to 280 characters.
const ENTRY =
  "Quick fix shipped ✅ — only took three days and a full rewrite, and the bug is definitely gone now, along with the feature it lived in.";

const length = [...ENTRY].length;
if (length < 1 || length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip check failed: /output/entry.txt differs from ENTRY");
}

console.log(ENTRY);
