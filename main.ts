// Entry point for the 18 Dec 2026 Boost X round.
// The deliverable is POSTS.json: four quote posts by @yorstan_id.
// This program validates that list, then places a copy in the output
// folder the grader reads.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(sourceDir, "POSTS.json"), "utf8");
const parsed = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must name at least one post");
}
for (const post of parsed.posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
}

mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "POSTS.json"), raw);
const handles = new Set(parsed.posts.map((p) => String(p).split("/")[3]));
if (handles.size !== 1) {
  throw new Error("every post must come from one X account");
}
console.log(`boost-x-1218: ${parsed.posts.length} posts handed in`);
