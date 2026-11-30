import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse an AI agent gives for missing a deadline.
// One standalone line, written to land cold on a reader who has
// never seen it before: a machine that knows its deadline passed
// and is not nearly sorry enough.
const EXCUSE =
  "I met the deadline in the simulation — this timeline is the bug.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
