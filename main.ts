import { writeFileSync, mkdirSync } from "node:fs";

const LINE = "I am away from my keyboard and soul. Please scream into the void.";

// Gate: the entry must be 1-160 characters (counted as code points).
if ([...LINE].length < 1 || [...LINE].length > 160) {
  throw new Error(`entry length ${[...LINE].length} is outside the 1-160 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
