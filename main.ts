// Grandpa's one-line text: autocorrect turned a Sunday visit into a
// farewell, and Grandpa is quietly enjoying the attention it caused.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  'Autocorrect changed "see you Sunday" to "see you someday," so your ' +
  "mother has called three times already. I'm fine. I'm also enjoying " +
  "this. " +
  "— Grandpa";

// The gate accepts 1-200 characters; fail loudly rather than ship a
// line the sealed scorer would zero out.
if (line.length < 1 || line.length > 200) {
  throw new Error(`line is ${line.length} characters, outside 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
