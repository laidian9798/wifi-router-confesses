// One Line: Your Wi-Fi Router Finally Confesses
// make.fun bounty: u-nenkmaulana98-ops-one-line-your-wi-fi-router-25586e68
//
// The router's first words after years of silence. It does not
// apologise and it does not blame the firmware: it names the real
// culprit (the microwave, which genuinely shares its 2.4 GHz band),
// the exact worst moment (movie night, right at the good part),
// and the grudge it has been carrying (six years of taking the
// blame). Three short sentences, deadpan, the punch lands last.
//
// Deterministic: no input, no network, no randomness, no clock.
// Node 22+, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "It's the microwave. It's always been the microwave. Every movie night, right at the good part — and I've taken the blame for six years.";

// The gate from the brief: UTF-8 text of 1 to 280 characters,
// not only white space. Fail loudly rather than write an
// invalid entry, and keep it to the one line the brief asks for.
const MAX_CHARS = 280;
if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line, no line breaks");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must have no leading or trailing whitespace");
}
if (!LINE.endsWith(".")) {
  throw new Error("entry line must end with a period");
}
if (/https?:\/\/|0x[0-9a-fA-F]{8,}/.test(LINE)) {
  throw new Error("entry line must not contain links or wallet addresses");
}

// The confession is built as three beats — culprit, culprit again,
// worst moment plus grudge — so guard the shape, not just the size:
// exactly three sentences, and the microwave named in the first two.
const sentences = LINE.split(". ").length;
if (sentences !== 3) {
  throw new Error(`entry line must be three sentences, got ${sentences}`);
}
if (!LINE.startsWith("It's the microwave. It's always been the microwave.")) {
  throw new Error("entry line must open by naming the microwave twice");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Read it back: the file on disk must be exactly the line above,
// byte for byte, with no trailing newline sneaking in.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  throw new Error("self-check failed: entry.txt does not match the entry line");
}
console.log(`wrote entry.txt (${LINE.length} characters)`);
