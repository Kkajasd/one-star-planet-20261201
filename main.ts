import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of Planet Earth — single plain-text line, under 160 chars.
// The joke: Earth as a live-service game — gorgeous, but the spawn points are
// unfair and the developers have not patched it since launch, 4.5 billion
// years ago. Specific, recognisable, and it still lands on a second read.
const ENTRY =
  "One star. Great graphics, terrible spawn points, and the admins haven't shipped a patch in 4.5 billion years.";

// The gate requires 1-159 characters of UTF-8 text, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-159 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
