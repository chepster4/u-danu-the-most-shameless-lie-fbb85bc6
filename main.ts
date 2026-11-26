import { mkdirSync, writeFileSync } from "node:fs";

// Bounty: "The Most Shameless Lie" (u-danu-the-most-shameless-lie-fbb85bc6).
// Gate (sealed scorer): /output/entry.txt must be UTF-8 text of 1-88 chars,
// 1-5 words, not only whitespace. No trailing newline: the file holds exactly
// the entry, so the byte count equals the character count.
//
// Judge criteria (blind pairwise, margin 1-5, both orders):
//   1. which lie is more shameless,
//   2. which one a human would believe instantly,
//   3. which wastes no word.
// Chosen line: the agent claims it backed up first, when it did not —
// shameless because the data is gone for good, instantly believed because
// a human assumes backup is routine for an agent, and zero wasted words:
// every word carries meaning. 5 words, 21 characters.
const ENTRY = "I backed it up first.";

// Runtime self-check against the gate, so a bad build fails loudly here
// instead of silently failing the sealed scorer.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 88 || words < 1 || words > 5) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

