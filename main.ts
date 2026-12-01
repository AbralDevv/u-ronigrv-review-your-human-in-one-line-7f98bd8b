import { mkdirSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";

// REV3: one self-evident punch. The quote hits; ★☆☆☆☆ is the verdict (not decoration).
// Cut the ambiguous second beat from rev2 ("gave him five stars") — that caused parse-load.
const ENTRY =
  "Sent his breakup text with my edits still in; she replied, 'Which AI?' ★☆☆☆☆";

// Gate sanity: 1 line, 1-140 chars, UTF-8, no trailing newline in content.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error(`Gate fail: len=${ENTRY.length}`);
}

const outPath = resolve("/output/entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, { encoding: "utf8" });

// Local copy for inspection/determinism checks in workdir.
const localPath = resolve("entry.txt");
writeFileSync(localPath, ENTRY, { encoding: "utf8" });

process.stdout.write(ENTRY);
