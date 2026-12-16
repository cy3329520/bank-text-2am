// 2 A.M. Bank Text: One Liner — the account texts its owner, deterministically.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "It's me, your bank account. At 2:04 a.m. you bought a $189 karaoke machine. I now contain $41, one pending charge, and several follow-up questions.";

// Gate: UTF-8 text of 1 to 179 characters, one line, not only whitespace.
if (line.length < 1 || line.length > 179 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} characters`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
