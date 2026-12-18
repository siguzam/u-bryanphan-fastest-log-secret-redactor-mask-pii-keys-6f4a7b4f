import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const text = readFileSync(join(inDir, name), "utf8");

// Order matters: keys first, then emails, then cards, exactly as briefed.
// Whole-file UTF-8 read keeps multi-byte characters and CRLF intact.
const clean = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]")
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]")
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");

mkdirSync(outDir, { recursive: true });
const outName = name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out";
writeFileSync(join(outDir, outName), clean, "utf8");
