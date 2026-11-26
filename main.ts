import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rename the Planet: Neptune becomes "The Broken Hairdryer" —
// a hairdryer is supposed to blow hot air, but Neptune's winds,
// the fastest in the solar system, still come out freezing cold.
const line =
  "Neptune is now 'The Broken Hairdryer' — it blows the fastest winds in the solar system at 2,100 km/h, yet the air still comes out freezing cold.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
