import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My side project has 47 folders called utils, one function named doStuff that takes nine arguments, and a README that still says coming soon after three years.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
