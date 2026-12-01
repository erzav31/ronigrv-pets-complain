// Pets Complain: One Line, One Laugh
// Entry program: writes one single-line complaint, in a dog's voice,
// to /output/entry.txt. Gate: UTF-8 text, 1-140 characters, not only
// whitespace. This line is 96 characters.
//
// The line: a dog complains about his human. The human brags the dog
// obeys 20 commands; the twist is that "stay" never applies to the
// human himself, who leaves the dog alone for 9 hours.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My human brags I obey 20 commands, yet 'stay' never applies to him leaving me alone for 9 hours.";

// Self-check against the published gate before writing: 1-140 chars,
// single line, not only whitespace. Fail loudly instead of shipping
// an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry length ${LINE.length} outside gate 1-140`);
}
if (!LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
