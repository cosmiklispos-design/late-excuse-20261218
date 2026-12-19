import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "My alarm clock demanded overtime, my coffee called in sick, and my GPS insisted on giving Monday the scenic tour.";

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
console.log(`Characters: ${line.length}`);
