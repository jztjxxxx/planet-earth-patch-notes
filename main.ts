// Planet Earth v2.0 Patch Notes — one dry changelog line for the planet's latest release.
// Writes the entry to /output/entry.txt and self-checks it fits the 1–180 character gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `v2.0: removed the 'once in a century' tag from floods, fires, and heatwaves. They now ship annually, as documented.`;

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

const chars = [...ENTRY].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry.txt must be 1–180 characters, got ${chars}`);
}
if (!ENTRY.trim()) {
  throw new Error("entry.txt must not be only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`Wrote ${outFile} (${chars} characters)`);
