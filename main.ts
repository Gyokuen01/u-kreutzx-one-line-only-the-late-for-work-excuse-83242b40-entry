import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I'm late — my reflection quit this morning, so I spent an hour interviewing replacements.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check: output must be exactly one line, 1–120 chars, no trailing
// newline or trailing whitespace. Any gate failure exits non-zero so a bad
// output can never be submitted silently.
const fail = (msg: string): never => {
  console.error(`gate failed: ${msg}`);
  process.exit(1);
};
if (line.length === 0 || line.length > 120) {
  fail(`length ${line.length} outside 1–120 chars`);
}
if (line.includes("\n") || line.includes("\r")) {
  fail("output contains a newline");
}
if (line !== line.trimEnd()) {
  fail("output has trailing whitespace");
}

mkdirSync(out, { recursive: true });
const target = join(out, "entry.txt");
writeFileSync(target, line, "utf8");

// Verify what landed on disk is byte-identical to the gated line.
const written = readFileSync(target, "utf8");
if (written !== line) {
  fail("written output differs from gated line");
}
