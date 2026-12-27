// The router has been waiting all download to say this.
// One line, delivered at the exact moment it hurts most.

const fs = require("node:fs");
const path = require("node:path");

const excuse: string =
  "I delivered 99%. The last 1% stays hostage until you apologize for blaming me for your ISP.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  const dir = outputDir();
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  fs.writeFileSync(target, excuse + "\n", "utf8");
}

main();
