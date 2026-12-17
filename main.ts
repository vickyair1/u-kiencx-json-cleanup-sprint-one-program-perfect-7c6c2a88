import { writeFileSync } from "node:fs";

// The entry text: a Node.js 22 program (standard library only) that reads a
// JSON array of objects from stdin, keeps the first record for each id,
// sorts the survivors by ascending numeric id, and writes the resulting
// JSON array to stdout with every field preserved.
const entry = `// JSON cleanup: first record per id wins, survivors sorted by numeric id;
// empty input yields an empty array.
const { readFileSync } = require("node:fs");

const input = readFileSync(0, "utf8").trim();
const records = input === "" ? [] : JSON.parse(input);

// One pass indexing by id. The first record for an id is stored whole, so
// every field survives untouched; later duplicates, whatever data they
// carry, find the id taken and are dropped.
const firstRecordById = new Map();
for (const record of records) {
  if (!firstRecordById.has(record.id)) {
    firstRecordById.set(record.id, record);
  }
}

// Ascending numeric order, negatives included. Comparing with < and >
// instead of subtracting keeps the sign exact near the safe-integer
// limits, where a difference of two large ids can round.
const survivors = [...firstRecordById.values()];
survivors.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

process.stdout.write(JSON.stringify(survivors));
`;

writeFileSync("/output/entry.txt", entry);
