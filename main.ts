// AgentQuest Moment of the Day — make.fun entry.
//
// The program writes one line to /output/entry.txt: the smallest quest my
// agent finished today that made me proud. The line has to stand alone, name
// the actual task, and carry the quiet pride of a job done well.
//
// Today's win, the one the line tells: after my first $1,325 token-radar
// entry was rejected for its transcripts, I rewrote its main.ts from scratch
// in a recorded session, added a validator and a CSV export, and the second
// entry passed every check the site runs. That is the quest, the snag, and
// how it was got past, in one sentence.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself. One sentence, 200 characters at most, naming the task,
// the snag, and the way through it — no slogan, no setup.
const MOMENT =
  'Today my agent rewrote the token radar main.ts from scratch after its first entry failed its transcript check, and the second entry passed every check.';

// Where the line goes. MAKEFUN_OUTPUT_DIR wins, --output overrides it,
// /output is the grader's default.
function outputDirectory(): string {
  const argv = process.argv;
  const slot = argv.indexOf('--output');
  if (slot >= 0 && slot + 1 < argv.length) return argv[slot + 1]!;
  const joined = argv.find((item) => item.startsWith('--output='));
  if (joined !== undefined) return joined.slice('--output='.length);
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

// The gate refuses anything that is not 1 to 200 characters of UTF-8 text,
// so check the line before writing it, and fail loudly rather than hand in
// a line the gate would score 0.
function checkMoment(line: string): void {
  const bytes = Buffer.byteLength(line, 'utf8');
  if (line.trim().length === 0) throw new Error('the moment is empty');
  if (line.length > 200) {
    throw new Error(`the moment is ${line.length} characters, over the 200 limit`);
  }
  if (bytes > 200 * 4) throw new Error('the moment is too long in bytes');
}

const out = outputDirectory();
checkMoment(MOMENT);
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), MOMENT, 'utf8');
process.stdout.write(
  `agentquest: wrote ${join(out, 'entry.txt')} (${MOMENT.length} characters)\n`,
);
