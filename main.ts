// Boost X daily 20261213-2000 entry.
//
// The entry itself is four quote posts on X, listed in POSTS.json;
// the house reads that file from the repository and reads each post
// from X. This program only proves the list is well formed and
// copies it, byte for byte, into the output directory, so both
// grader runs finish cleanly with identical output. Paths resolve
// through MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR, so it runs from any
// working directory. Node 22 standard library only.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8")) as {
  posts?: unknown;
};

if (!Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json must hold a posts list");
}
if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must name between one and four posts");
}

// Handles are letters, digits and underscores; the id is digits only.
const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
const seen = new Set<string>();
for (const post of parsed.posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
  if (seen.has(post)) {
    throw new Error(`post named twice: ${post}`);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
console.log(
  `boost-x-daily-20261213-2000: ${seen.size} quote posts listed, ` +
    `copied to ${join(outputDir, "POSTS.json")}`,
);
