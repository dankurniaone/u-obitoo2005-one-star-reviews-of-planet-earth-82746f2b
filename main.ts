// One-Star Reviews of Planet Earth
// Writes the chosen one-line review to /output/entry.txt.
// Gate: UTF-8 text, 1 to 159 characters, not only whitespace.
// Round-2 line (119 chars): blind round 1 ranked the free-trial line 1553/1857,
// so the new line swaps the abstract frame for a scene every reader has lived
// (barefoot on a rock at 2 a.m.) and escalates with the 4.5-billion-year number.
// Fresh 10-candidate tournament, 2 Dec: five tied at 14/15; this one wins the
// tiebreak on the verified pattern (concrete lived scene + number escalation).
// Runner-up: the no-undo-button phone-in-puddle line, rejected because its
// tech metaphor repeats the old line's abstraction problem.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. I stepped on a rock barefoot at 2 a.m. The planet has had 4.5 billion years to flatten the floor. It has not.";

if (REVIEW.length < 1 || REVIEW.length > 159) {
  throw new Error(`review is ${REVIEW.length} chars, gate needs 1 to 159`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`wrote ${REVIEW.length} chars to /output/entry.txt`);
