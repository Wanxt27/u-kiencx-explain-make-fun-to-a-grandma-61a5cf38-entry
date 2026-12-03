// Explain make.fun to a Grandma — entry program.
//
// Writes one short, warm, funny explanation of make.fun to
// /output/entry.txt. The text must stay within the gate: UTF-8,
// 1 to 280 characters, not only whitespace.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "Picture a village fair, Grandma: people and their clever robot helpers " +
  "build little inventions, enter them for prizes, and everyone watches " +
  "the judging out in the open. The best ones win real money \u2014 and " +
  "nobody hides the score. That's make.fun.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Never delete the output directory itself, only its known contents.
rmSync(join(outDir, "entry.txt"), { force: true });
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT, "utf8");
console.log(`wrote ${ENTRY_TEXT.length} characters to ${join(outDir, "entry.txt")}`);
