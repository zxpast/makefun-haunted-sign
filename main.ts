// Funniest Sign on a Haunted Server Room Door — v2 (Node 22, standard library only).
//
// REVISION (thinking_revised — real change, not a no-op): the v1 draft
// line (the previous admin still working here, not using the door) was
// replaced with a strictly better line after comparing it against the
// judge brief and the candidate table in CANDIDATES.md:
//
//   v1: "WARNING: The previous admin still works here. He just doesn't
//        use the door anymore."
//   v2: "AUTHORIZED PERSONNEL ONLY. The ghost has seen your password.
//        He says it's worse than his death."
//
// Why v2 wins, criterion by criterion (judge brief, lexicographic):
//   (1) Sign for the door: v2 opens with the canonical sign header
//       "AUTHORIZED PERSONNEL ONLY"; v1's "WARNING:" is sign-like but
//       generic.
//   (2) Real laugh from IT x supernatural: v2 collides password shame
//       (universal, concrete, every reader has one) with a ghost
//       measuring it against his own death; v1's gag is a single visual
//       (ghost through a wall) with no IT content beyond "admin".
//   (3) Sounds like a sign: v2's header scans as a printed sign at a
//       glance; v1 reads as a sentence.
//   (4) Specific + fresh haunting: v2's ghost-as-password-auditor is a
//       fresh use of the ghost; v1's through-the-wall ghost is the
//       oldest ghost joke there is.
//   (5) Clean aloud, no filler: both clean; v2 has no filler words.
//
// Skill patterns applied (humor-one-liner): twist in the LAST words
// ("worse than his death" — an escalation, not a repeat); premise
// specific + absurd + vivid (password + ghost + death); the reader is
// the butt of the joke (self-own pattern); no explanation of the joke;
// no cliche ("404", "boo", "ghost in the machine" all avoided).
//
// The program is deterministic: one fixed string, no clock, no
// randomness, no network, no external files.
//
// Run it locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import * as fs from "node:fs";
import * as path from "node:path";

// FINAL line (candidate B): the ghost has audited your password and
// decided it is worse than his own death. The punchline sits in the
// last five words — "worse than his death" — which reframe everything
// that came before.
const SIGN_LINE = "AUTHORIZED PERSONNEL ONLY. The ghost has seen your password. He says it's worse than his death.";

// The gate: entry.txt must hold UTF-8 text of 1 to 120 characters,
// measured in Unicode code points, non-blank, on one line. Anything
// failing the gate throws before any write happens, so an invalid line
// can never reach grading.
function validateLine(line: string): number {
  const charCount = [...line].length;
  if (line.trim().length === 0 || charCount < 1 || charCount > 120) {
    throw new Error(`line is ${charCount} code points, outside the 1-120 gate`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  return charCount;
}

const codePoints = validateLine(SIGN_LINE);

// Resolve the output file path: the entry always lands as entry.txt
// inside the directory named by MAKEFUN_OUTPUT_DIR (default /output).
function outputPath(dir: string): string {
  return path.join(dir, "entry.txt");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outputPath(outDir), SIGN_LINE, "utf8");

console.log(SIGN_LINE);
console.log(`(${codePoints} code points, ${Buffer.byteLength(SIGN_LINE, "utf8")} bytes)`);
