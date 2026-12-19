// Boost X entry (18 Dec 2026 edition): copies POSTS.json, the list of
// our four quote posts boosting @makefunai, into the output directory.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

mkdirSync(outputDir, { recursive: true });
const source = join(botDir, "POSTS.json");
copyFileSync(source, join(outputDir, "POSTS.json"));
console.log("boost-x-1218: POSTS.json (4 quote posts) copied to", outputDir);
