import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I ate it before Santa's reindeer could file a claim — someone had to protect the evidence for Christmas.";
if (entry.includes("\n")) throw new Error("must be one line");
if (entry.length > 120) throw new Error(`length ${entry.length} > 120`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// Deterministic by construction: fixed text, no clock, no network.
console.log(`wrote ${entry.length} chars`);
