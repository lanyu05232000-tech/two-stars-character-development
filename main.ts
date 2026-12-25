// Revised v2: star rating up front so it reads as a review at a
// glance, the second planner makes the loop concrete, and the
// sequel already in the cart is the turn at the end.
import { mkdirSync, writeFileSync } from "node:fs";

const CHAR_CAP = 200;

const entry =
  "★★☆☆☆ — A promising lead spends 2026 buying a planner, then a better planner for planning to use it, and the sequel is already in my cart.";

function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) {
    throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must stay on a single line");
  }
}

assertWithinCap(entry, CHAR_CAP);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");

console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
