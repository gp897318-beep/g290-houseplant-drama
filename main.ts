import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pattern: exact duration number + three-beat escalation + betrayal closer
// (formal complaint, unionized roots, replaced by the cat).
// Drama Queen Houseplant — one line in the voice of a neglected houseplant.
// The plant complains about 63 days without water, escalating from a formal
// complaint to unionized roots to being replaced by the cat.
const ENTRY =
  "Day 63 without water. My leaves have filed a formal complaint, my roots have unionized, and the cat has been promoted to my replacement.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
