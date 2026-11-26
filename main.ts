// Funniest Sign on a Haunted Server Room Door — make.fun entry
//
// The joke: a flat, official WARNING sign for one specific rack.
// Rack 13 is haunted, but the sign does not offer an exorcism — it
// offers a knock code. Knock twice at 3 a.m. and the ghost turns out
// to be Dave, the last on-call engineer, still on call since 2019:
// he never left, he just died on shift and nobody updated the rota.
// The humour is the deadpan collision of haunting and ops life —
// a specific rack, a specific hour, a named colleague, and an
// on-call shift that has outlived the man working it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line is a plain constant: the whole entry is one fixed sentence,
// written verbatim. No input, no network, no randomness.
const LINE =
  "WARNING: Rack 13 is haunted — if it knocks at 3 a.m., knock twice: that's just Dave, still on call since 2019.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Validate the gate: 1-120 UTF-8 chars, single line, not only whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 120) {
  throw new Error(`entry is ${chars.length} characters, must be 1-120`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch");
}

console.log(`entry length: ${chars.length} characters`);
console.log(LINE);
