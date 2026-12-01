import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I missed standup because my VPN connected me to the office printer, and it spent fifteen minutes silently judging my blockers.";
if (entry.length < 1 || entry.length > 180) {
  throw new Error("entry.txt must be 1 to 180 characters");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
