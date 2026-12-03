import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The residents shut themselves off for eight hours a day, lying motionless in the dark like unplugged appliances, and call it rest. One star; the planet's main attraction is a nap.";

// Bounty gate: entry must be 1–250 characters (179 here).
if (ENTRY.length < 1 || ENTRY.length > 250) {
  throw new Error(`Entry is ${ENTRY.length} chars; must be 1–250.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
