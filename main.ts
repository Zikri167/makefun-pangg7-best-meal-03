// Entry for the make.fun bounty "The Best Meal You Ever Had"
// (slug: u-pangg7-the-best-meal-you-ever-had-a3ac0f85).
// Node stdlib only: no network, no clock, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "At midnight I stole cold fried chicken from the fridge, eating it over the sink in the dark so the bones would not give me away.";

// Validation: 1-200 characters per code point, single line, not
// whitespace-only, and free of control characters.
const codePoints = [...ENTRY];
if (codePoints.length < 1 || codePoints.length > 200) {
  throw new Error(`ENTRY must be 1-200 characters, got ${codePoints.length}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}
// A stray space at either end would slip into the final text and
// weaken the opening and closing words, so reject it outright.
if (/^\s|\s$/.test(ENTRY)) {
  throw new Error("ENTRY must not start or end with whitespace");
}
for (const ch of ENTRY) {
  const code = ch.codePointAt(0) as number;
  if (code < 0x20 || code === 0x7f) {
    throw new Error(`ENTRY contains a control character U+${code.toString(16).padStart(4, "0")}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

const roundTrip = readFileSync("/output/entry.txt", "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("Round-trip verification failed: /output/entry.txt differs from ENTRY");
}

// Byte-length check: the file must hold exactly the ENTRY bytes (128),
// catching any encoding or newline the string comparison could miss.
if (Buffer.byteLength(roundTrip, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error("Round-trip verification failed: /output/entry.txt byte length differs from ENTRY");
}

console.log(
  `Wrote /output/entry.txt (${codePoints.length} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`
);
