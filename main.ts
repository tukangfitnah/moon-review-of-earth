// One Line: The Moon's Review of Earth
// (u-nenkmaulana98-ops-one-line-the-moon-s-review-of-f0bbf32e)
//
// The Moon, after four billion years of watching Earth, files its
// review in a single line. It opens on its oldest job — pulling the
// tides — then on the newest thing it has learned to watch: the city
// lights blinking on below. The punchline is the one species that
// finally looked back: it walked on the Moon once, in 1969, and
// never came back. No praise, no poetry — just the record, and the
// quiet fact that the visit was a one-off.
//
// The line is 131 characters, inside the bounty's 140-character cap.
// The program writes exactly this line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt), UTF-8, no trailing newline.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I pulled your tides and watched your lights blink on for four billion years; you looked up, walked on me once, and never came back.";

// The bounty caps an entry at 140 characters; fail loudly instead of
// ever writing an over-long line.
if (LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, over the 140 limit`);
}

// Revision note (second writing pass): "walked on me once" was chosen
// over "left footprints in me" because the Moon speaks of itself as a
// host, not a landscape — the line stays a review, not a postcard.
// A second guard belongs here too: one line means one line, so any
// embedded newline fails the run instead of shipping a broken entry.
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// The grader reads /output as a different user, so the entry must be
// world-readable even under a restrictive umask.
chmodSync(outPath, 0o644);
