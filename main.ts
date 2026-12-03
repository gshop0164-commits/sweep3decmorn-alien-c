import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The residents shut themselves off for eight hours a day, lying motionless in the dark like unplugged appliances, and call it rest. One star; the planet's main attraction is a nap.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
