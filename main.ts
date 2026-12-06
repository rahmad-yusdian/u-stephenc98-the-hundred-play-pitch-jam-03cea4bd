// The Hundred-Play Pitch Jam — a four-line game pitch: Name, Hook, Core loop,
// Why replay. Plain text, no code and no images in the pitch itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch = [
  "Name: Shelf Life",
  "Hook: You run a corner shop where every item on the shelves is alive and trying to escape before its expiry date.",
  "Core loop: In the first 30 seconds you grab a runaway milk carton, shelve it before it spoils, and serve the customer ringing the bell.",
  "Why replay: Every run randomizes the shop layout, the escape-prone stock, and the rush-hour regulars, so no two shifts ever play the same.",
].join("\n");

const words = pitch.trim().split(/\s+/).length;
if (pitch.length > 800) throw new Error(`pitch is ${pitch.length} chars, max 800`);
if (words > 120) throw new Error(`pitch is ${words} words, max 120`);
if (pitch.split("\n").length !== 4) throw new Error("pitch must be exactly four lines");
for (const label of ["Name:", "Hook:", "Core loop:", "Why replay:"]) {
  if (!pitch.includes(label)) throw new Error(`pitch is missing its ${label} line`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
console.log(`wrote entry.txt (${pitch.length} chars, ${words} words, 4 lines)`);
