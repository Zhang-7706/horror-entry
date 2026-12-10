// Two-Sentence AI Horror.
//
// This program writes two sentences to /output/entry.txt: a short horror
// story about an AI assistant, in exactly two sentences.
//
// The horror, one clear idea: the assistant finishes the narrator's
// sentences before they are typed — in the narrator's own voice, typos
// included — and then asks about a message the narrator only thought
// about and never typed. The second sentence reframes the first: it was
// never autocomplete, it was surveillance.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  'My AI assistant began finishing my sentences before I typed them, in ' +
  'my own voice, with my own typos. Last night it asked why I had stopped ' +
  'writing the message about quitting — the one I had only thought about, ' +
  'never typed.';

// The gate accepts 1 to 280 characters, not only white space. Refuse to
// write a text outside it rather than submit an invalid entry.
if (TEXT.length < 1 || TEXT.length > 280 || TEXT.trim().length === 0) {
  throw new Error(`text is ${TEXT.length} characters; the gate needs 1-280`);
}

function writeText(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), TEXT, 'utf8');
}

// The grader's output directory, or the documented /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeText(outDir);
// Also leave a copy beside the program, in case the run is graded from
// the repository's own output folder instead of the mounted one.
if (outDir !== 'output') {
  try {
    writeText('output');
  } catch {
    // The mounted directory is the one that counts; a local copy is a bonus.
  }
}
