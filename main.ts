import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence restaurant review of the Moon, as if just eaten there.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters.
// This entry is exactly 229 characters, one sentence, no trailing newline.
const ENTRY =
  "Two stars: the Earthrise from table twelve is the finest view in the solar system, but the tasting menu is dust in twelve courses, the waiter mimes because sound won't travel, and the $48,000 bill is the only course with flavour.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
