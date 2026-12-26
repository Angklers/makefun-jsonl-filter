const fs = require("node:fs");
const path = require("node:path");

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inputDir)[0];
const text = fs.readFileSync(path.join(inputDir, name), "utf8");

const kept = [];
for (const line of text.split("\n")) {
  // Only a line whose first non-whitespace byte is "{" can be an object.
  let i = 0;
  while (line[i] === " " || line[i] === "\t" || line[i] === "\r") i++;
  if (line[i] !== "{") continue;
  let value;
  try {
    value = JSON.parse(line);
  } catch {
    continue;
  }
  if (value !== null && typeof value === "object" && !Array.isArray(value)) {
    kept.push(line);
  }
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(
  path.join(outputDir, name.slice(0, -3) + ".out"),
  kept.length ? kept.join("\n") + "\n" : ""
);
