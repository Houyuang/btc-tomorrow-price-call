// BTC Tomorrow: Sharpest Price Call Wins
// Entry program: writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt) and prints the exact same bytes to stdout.
// Node standard library only. No network calls. Deterministic.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC $47,418 tomorrow (Dec 9): the 24h range $48,768\u2013$46,068 spans $2,700, and a 50% retrace from the $46,068 low lands at $47,418 \u2014 with the 25bp Fed hike 95% priced in, a no-surprise FOMC dot plot squeezes shorts crowded below $50,000. Wrong below $46,000.";

// Gate sanity: the entry must be 1-400 UTF-8 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 400 || ENTRY.trim().length === 0) {
  throw new Error("ENTRY fails the 1-400 char gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Round-trip check: the file must hold exactly the bytes we print.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
process.stdout.write(ENTRY);
