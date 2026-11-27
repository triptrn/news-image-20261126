import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deterministic: copies the fixed entry.png byte-for-byte, so two runs
// produce identical output. OUTPUT_DIR overrides the destination for tests.
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const png = readFileSync(new URL("./entry.png", import.meta.url));
writeFileSync(join(outDir, "entry.png"), png);
