import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I'm late — my reflection quit this morning, so I spent an hour interviewing replacements.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line, "utf8");
