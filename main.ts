// Entry for the make.fun bounty:
// "One Line to Your Boss You'd Never Send"
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const unsentLine =
  "Per my last email, which I wrote, sent, and watched you not read: the deadline was yesterday, and so was my patience.";

const OUTPUT_FILE = "entry.txt";

function writeEntry(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, OUTPUT_FILE), unsentLine + "\n", "utf8");
}

writeEntry();
