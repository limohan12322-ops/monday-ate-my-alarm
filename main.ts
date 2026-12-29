import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const line = "My alarm went off; I negotiated like it was a hostage situation, lost, and woke up as Monday’s cautionary tale.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
