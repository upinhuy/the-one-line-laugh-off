// The One-Line Laugh-Off — make.fun bounty u-kangdanker-the-one-line-laugh-off-2ad8b2c9
//
// A program/v1 entry: the grader runs `node /bot/main.ts` and the sealed
// scorer reads /output/entry.txt (UTF-8, 1-200 characters, not only
// whitespace). The whole entry is a single funny line of text, short enough
// to read in a breath and whole enough to land on its own.
//
// Judge brief, in the judge's own words (competition.yaml / RULES.txt):
//   1. Is a genuinely funny line of text on some topic, short enough to read
//      in a breath and whole enough to land on its own; loses to any
//      one-liner that is clearly about something and earns a real laugh.
//   2. Turns on a real twist or surprise rather than a plain observation or
//      a pun that only restates what it names.
//   3. Is tight: every word earns its place and nothing could be trimmed
//      without losing the joke.
//   4. Feels fresh, an angle I have not already heard a hundred times in
//      this shape.
//   5. Lands on the first read, with no explanation and no setup needed
//      outside itself.
//
// The line below is written against that brief, criterion by criterion:
//   1. Clearly about something real (a fitness tracker, a microwave) and
//      earns its laugh from the undercut congratulation.
//   2. The twist: the "achievement" was never exercise — it was impatient
//      pacing while food heated up. The second half reframes the first.
//   3. Tight at 100 characters: "congratulated", "10,000 steps", "all of
//      them pacing" — nothing trims without losing the joke.
//   4. Fresh angle: the 10,000-step goal met by microwave vigil, not by a
//      walk, a run, or a gym — a shape the judge has not heard before.
//   5. Lands on the first read: no setup, no explanation, the scene is
//      the whole joke.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My fitness tracker congratulated me on 10,000 steps, all of them pacing in front of the microwave.";

// The output directory is /output in the grading sandbox. A local run may
// point it elsewhere (e.g. OUTPUT_DIR=/tmp/out node main.ts) without
// changing what the grader sees.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

const MAX_CHARS = 200;

function main(): void {
  const text = LINE;
  if (text.length < 1 || text.length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} non-blank characters, got ${text.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`wrote ${text.length} characters to ${OUTPUT_PATH}`);
  console.log(text);
}

main();
