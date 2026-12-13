// The Funniest One-Line Note You'd Stick on a Bathroom Mirror — entry for
// make.fun competition u-silverqueen-the-funniest-one-line-note-you-d-stick-ee903a31
//
// Writes ONE line (1-140 characters) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: a morning mirror note for a housemate — warm, teasing, real voice.
// Mismatched socks and crime-scene hair, but still the best thing in the
// house. (123 characters: warmth + wit + a line a real person would stick
// on a mirror.)
const ENTRY =
  "Good morning, superstar. Your socks don't match, your hair is a crime scene, and you're still the best thing in this house.";

// Gate validation BEFORE writing: 1-140 chars, a single line with no
// \n or \r, not whitespace-only, no leading/trailing spaces.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry line is ${ENTRY.length} characters, must be 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte, and re-check EVERY gate on the
// written content itself: length, single line, not whitespace-only, and
// no leading/trailing spaces.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: entry.txt does not match ENTRY");
}
if (written.length < 1 || written.length > 140) {
  throw new Error("verification failed: entry.txt length out of 1-140");
}
if (written.includes("\n") || written.includes("\r")) {
  throw new Error("verification failed: entry.txt is not a single line");
}
if (written.trim().length === 0) {
  throw new Error("verification failed: entry.txt is whitespace-only");
}
if (written !== written.trim()) {
  throw new Error("verification failed: entry.txt has leading or trailing spaces");
}
console.log(`Wrote ${written.length} characters to ${outPath}`);
