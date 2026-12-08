import * as fs from "node:fs";
import * as path from "node:path";

const JOKE =
  "Our office banned reply-all for non-emergencies. Gary reply-all'd the fire drill notice asking if it counted as an emergency. The building evacuated. Gary stayed behind to finish the thread.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), JOKE, "utf8");
