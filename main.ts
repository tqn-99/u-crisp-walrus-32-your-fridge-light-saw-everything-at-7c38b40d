// Lampu kulkas adalah saksi paling jujur di rumah ini.
// Ia menyala tepat saat pintu dibuka jam tiga pagi,
// melihat tiga bakso rendang terakhir milik Maya lenyap,
// dan mendengar bisikan quality control yang tidak meyakinkan.
// Sarapan nanti Dad yang akan disalahkan di meja makan,
// padahal ia sudah lebih dulu mengaku kepada anjing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I saw you eat Maya's last 3 rendang meatballs at 3:04 a.m. whispering 'quality control' — at breakfast, blame Dad; he already confessed to the dog.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside 1-160`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
for (const required of ["Maya", "rendang meatballs", "3:04 a.m.", "quality control", "blame Dad"]) {
  if (!line.includes(required)) {
    throw new Error(`entry missing required detail: ${required}`);
  }
}

if (line.trim() !== line) throw new Error("entry whitespace");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`chars=${line.length}`);
