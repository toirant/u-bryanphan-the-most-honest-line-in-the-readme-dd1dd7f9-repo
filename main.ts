// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line a maintainer would actually paste above the badges:
// specific, a little weary, and true in a way the docs never quite are.
const line =
  "This works in production and on exactly one laptop — mine — and I no longer know which parts are load-bearing, so please touch nothing on a Friday.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
