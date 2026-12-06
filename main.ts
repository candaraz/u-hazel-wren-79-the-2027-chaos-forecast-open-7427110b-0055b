import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const line =
  "March 2027: the ATM queue snakes past the bakery, the rate board flashes 19%, and a man laughs, 'My life savings just became pocket change.'";

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
