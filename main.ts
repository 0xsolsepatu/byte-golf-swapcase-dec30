import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputFile = readdirSync(inputDirectory).find((file) => file.endsWith(".in"));
const outputFile = inputFile.replace(/\.in$/, ".out");

const text = readFileSync(`${inputDirectory}/${inputFile}`, "latin1");
const swapped = text.replace(/[a-zA-Z]/g, (letter) =>
  String.fromCharCode(letter.charCodeAt(0) ^ 32),
);
writeFileSync(`${outputDirectory}/${outputFile}`, swapped, "latin1");
