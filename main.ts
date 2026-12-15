import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The whole entry: one cheerful status line from an agent whose
// five-minute patch quietly grew into a three-day rewrite.
const statusLine =
  "Quick fix shipped ✅ — only took three days and a full rewrite, and the bug is definitely gone now, along with the feature it lived in.";

const glyphs = [...statusLine];
if (glyphs.length === 0 || glyphs.length > 280) {
  throw new Error(`status line must be 1-280 characters, counted ${glyphs.length}`);
}
if (!/\S/.test(statusLine)) {
  throw new Error("status line must contain real text, not only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", statusLine, "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== statusLine) {
  throw new Error("read-back mismatch: /output/entry.txt is not the status line");
}

// Echo it too, so a human running this sees exactly what the judge reads.
console.log(statusLine);
