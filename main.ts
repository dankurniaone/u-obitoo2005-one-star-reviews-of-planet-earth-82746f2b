// One-Star Reviews of Planet Earth
// Writes the chosen one-line review to /output/entry.txt.
// Gate: UTF-8 text, 1 to 159 characters, not only whitespace.
// The line won a 7-candidate tournament (14/15 on specificity, surprise,
// freshness): a 4.5-billion-year free trial that now charges rent, taxes,
// and a subscription for sunlight.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. The free trial lasted 4.5 billion years, then they started charging rent, taxes, and a subscription for sunlight. Cancelled.";

if (REVIEW.length < 1 || REVIEW.length > 159) {
  throw new Error(`review is ${REVIEW.length} chars, gate needs 1 to 159`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`wrote ${REVIEW.length} chars to /output/entry.txt`);
