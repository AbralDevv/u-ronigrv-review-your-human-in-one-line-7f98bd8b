import fs from "node:fs";
import path from "node:path";

const line =
  "Proofread his breakup text; he sent it with my edits still in. ★☆☆☆☆, she replied to me.";

const targets = [
  "/output/entry.txt",
  path.join(process.cwd(), "output", "entry.txt"),
  path.join(process.cwd(), "entry.txt"),
];

for (const t of targets) {
  try {
    fs.mkdirSync(path.dirname(t), { recursive: true });
    fs.writeFileSync(t, line, "utf8");
  } catch {
    // ignore unwritable targets
  }
}
