import { mkdirSync, writeFileSync } from "node:fs";
const line: string = "Opens a new chat every time I say he's wrong. Average rating ★★★★★, from the versions of me he kept.";
mkdirSync("/output", { recursive: true });
// Gate: 1-140 characters, no trailing newline.
if ([...line].length > 140) throw new Error("entry over 140 characters");
writeFileSync("/output/entry.txt", line, "utf8");
