import { mkdirSync, writeFileSync } from "node:fs";

// The entry text: a Node.js 22, standard-library-only program that
// reads a JSON array of records from stdin, keeps the first record
// for each id, sorts by ascending numeric id, and writes the
// resulting JSON array to stdout with every field preserved.
const entry = `// Keep the first record for each id, then sort by numeric id.
// Records are never rebuilt, so every field is preserved as-is.
// One pass to deduplicate: O(n + m log m) overall, where m is
// the number of surviving records.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();

for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Compare ids numerically (never as strings, never by
// subtraction), so negatives and large safe integers order
// correctly.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(cleaned) + "\\n");
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
