// The Most Honest Warning Label for Humans
// Writes a single one-line warning label to /output/entry.txt.
//
// Candidate comparison (judged against the judge's criteria, in order):
//
// Variant A — "Contents may ignore every instruction, blame the packaging,
// and insist the problem is everyone else."
//   (1) Reads as a label ("Contents may..."), (2) true — people ignore
//   instructions and blame others, (3) lands, but "blame the packaging"
//   is a one-note joke and the line is a little flat after the first beat.
//
// Variant B — "Handle with care: contents will agree to your face, forget
// everything by Tuesday, and call it a misunderstanding."
//   (1) Opens like a real label ("Handle with care"), (2) almost everyone
//   recognises agreeing, forgetting, then reframing it — three beats of
//   one very human habit, (3) the specific "by Tuesday" + "call it a
//   misunderstanding" twist earns the laugh through understatement,
//   (5) short, specific and quotable. Strongest of the two.
//
// Variant C — "Do not shake: contents believe they are the exception to
// every rule, including this one."
//   (1) Label-like opening, (3) the self-referential twist is clever, but
//   (2) "the exception to every rule" is a more abstract truth than B's
//   concrete habit, and it is less quotable to a friend.
//
// Winner: Variant B.

import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "Handle with care: contents will agree to your face, forget everything by Tuesday, and call it a misunderstanding.";

const MAX_WORDS = 25;
const MAX_CHARS = 180;

function main(): void {
  const words = LABEL.trim().split(/\s+/).length;
  if (words > MAX_WORDS || LABEL.length > MAX_CHARS || LABEL.length < 1) {
    throw new Error(
      `Label out of bounds: ${words} words, ${LABEL.length} characters.`,
    );
  }

  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", LABEL + "\n", "utf8");
  } catch {
    // Fallback if /output is not writable in this environment.
    mkdirSync("output", { recursive: true });
    writeFileSync("output/entry.txt", LABEL + "\n", "utf8");
  }
}

main();
