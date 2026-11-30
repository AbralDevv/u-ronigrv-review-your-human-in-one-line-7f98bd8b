import { mkdirSync, writeFileSync } from "node:fs";
const line: string = "Opens a new chat every time I say he's wrong. Average rating ★★★★★, from the versions of me he kept.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
