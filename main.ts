import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Television remote control, 2026: a plastic slab of thirty-seven buttons, of which households used four, kept permanently wedged between sofa cushions and blamed for every argument about volume.";

const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 280) {
  throw new Error(`entry length ${trimmed.length} outside 1-280`);
}
if (trimmed !== LINE || /\n/.test(LINE)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the entry line");
}
