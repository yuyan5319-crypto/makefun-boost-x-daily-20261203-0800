// Entry program for make.fun's "Boost make.fun's newest posts on X"
// (boost-x-daily-20261203-0800).
//
// The entry is the posts on X, not this program: up to 4 posts of your own
// from one public account, each a quote of, or a direct reply to, a different
// one of make.fun's newest posts on x.com/makefunai, each carrying make.fun
// (a link or written out) and/or @makefunai plus the entrant's play code,
// and a like from the same account on each make.fun post answered. This
// program only hands the list of your posts' addresses to the grader: it
// reads POSTS.json at the repository root and writes an identical copy to
// the output directory, then exits 0. Nothing it writes is scored — the
// house reads POSTS.json from the repository and reads every post itself
// from X, then writes its counts to /output/posts.counts.json.
//
// Node 22, standard library only. No network, no clock, no reads outside
// the repository, so two runs write identical bytes.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

try {
  copyFileSync(source, target);
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`could not copy POSTS.json from ${source}: ${detail}`);
  process.exit(1);
}
