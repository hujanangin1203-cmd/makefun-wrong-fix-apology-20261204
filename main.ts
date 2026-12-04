// The Apology After the Wrong Fix (make.fun).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
// Writes the entry text from entry.txt to /output/entry.txt, the path the
// sealed scorer reads, and to ./output/entry.txt for a local run. The output
// is deterministic: the same entry text on every run, no network, no clock,
// no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8").trim();

for (const target of ["output/entry.txt", "/output/entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, entry);
  } catch {
    // /output exists only in the grader sandbox; locally ./output is enough.
  }
}

console.log(entry);
