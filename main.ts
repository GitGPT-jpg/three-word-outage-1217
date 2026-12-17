import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = "Pager Achieved Sentience";
const punch = "it now schedules our weekends and accepts only apologies";

function validate(line: string): void {
  if (!line.trim()) throw new Error("empty entry");
  if (line.length > 140) throw new Error(`too long: ${line.length}`);
  if (line.includes("\n")) throw new Error("must be one line");
  const head = line.split(" (")[0];
  if (head.split(/\s+/).length !== 3) throw new Error("alert must be three words");
  if (!/ \(.+\)$/.test(line)) throw new Error("needs parenthetical reason");
}

const line = `${opener} (${punch})`;
validate(line);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
