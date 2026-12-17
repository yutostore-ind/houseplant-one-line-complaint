// Houseplant's One-Line Complaint — the program writes one funny line to
// /output/entry.txt (1 to 160 characters). The line is fixed: the same
// bytes on every run, so the grader's runs agree.
//
// The joke: on day seven without water the plant has moved past guilt
// into quiet menace — it is surviving on its own condensation, and the
// cactus now knows everything. The punchline is the last word.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Day seven. I'm drinking my own condensation now, and the cactus knows all your secrets.";

const MAX_ENTRY_CHARS = 160;

function writeEntry(line: string): void {
  // Gate guard: the scorer only accepts 1..160 characters of non-blank
  // UTF-8 on a single line, so refuse to write anything outside that.
  if (line.trim().length === 0 || line.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry must be 1..${MAX_ENTRY_CHARS} characters`);
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry must be a single line');
  }
  // A text message arrives trimmed; stray edge whitespace would only
  // waste characters against the 160 limit, so reject it outright.
  if (line !== line.trim()) {
    throw new Error('entry must not have leading or trailing whitespace');
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
  } catch {
    // The grading sandbox mounts /output writable; this fallback only
    // keeps a local run working when it does not.
    mkdirSync('output', { recursive: true });
    writeFileSync(join('output', 'entry.txt'), line, 'utf8');
  }
}

writeEntry(LINE);
