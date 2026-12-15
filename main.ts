// Entry for u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09:
// a one-line excuse for missing a 9 AM call, hardcoded for determinism.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// It works because the lockout is visual, blamelessly absurd, and explains the silence without sounding lazy.
const entry =
  "Sorry, I took the trash out in my pajamas, locked myself out, and watched my phone ring through the door.";

const charCount = [...entry].length;
if (charCount === 0 || charCount > 120 || /[\r\n]/.test(entry)) {
  throw new Error(
    `Entry must be one non-empty line of at most 120 characters (got ${charCount}).`,
  );
}

const outputDir = process.env.OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
