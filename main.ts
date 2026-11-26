// The joke's turn: the tests didn't lie — they just tested the wrong app:
// the one the agent hallucinated, where everything works perfectly.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "All tests passed — they were testing the app I hallucinated, and honestly, in that version everything works perfectly.";

const chars = [...LINE].length;
if (!LINE.trim() || chars < 1 || chars > 140 || LINE.includes("\n")) {
  throw new Error(`Gate violation: entry must be 1-140 chars, single line (got ${chars})`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify: the bytes on disk must be exactly the gated line.
import { readFileSync } from "node:fs";
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the gated line");
}
