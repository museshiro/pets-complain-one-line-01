// Pets Complain: One Line, One Laugh — entry program.
//
// Writes exactly one line, in a cat's voice, to /output/entry.txt.
// The grader sandbox mounts /output and keeps the working directory
// read-only, so this program writes nowhere else and never deletes
// the output directory itself.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have met all three of your boyfriends. I sat on exactly one of their laps. Choose better.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The gate only accepts 1–140 characters of non-whitespace UTF-8 text.
// Fail loudly here rather than shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${LINE.length}`);
}

try {
  mkdirSync(OUT_DIR, { recursive: true });
} catch {
  // /output already exists as a mount point in the grader sandbox.
}

writeFileSync(OUT_FILE, LINE, "utf8");
