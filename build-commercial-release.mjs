import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const outputDir = process.argv[2];
if (!outputDir) throw new Error("Usage: node build-commercial-release.mjs <output-directory>");
fs.mkdirSync(outputDir, { recursive: true });

const html = fs.readFileSync("index.html", "utf8");
const parser = fs.readFileSync("natural-language-parser.js", "utf8");
const quality = fs.readFileSync("quality-report.js", "utf8");
const inlinePattern = /<script>([\\s\\S]*?)<\\/script>\\s*<script src="\\.\\/natural-language-parser\\.js[^"]*"><\\/script>\\s*<script src="\\.\\/quality-report\\.js"><\\/script>/;
const match = html.match(inlinePattern);
if (!match) throw new Error("Could not locate the expected application/parser/quality script sequence.");

const bundleSource = [parser, quality, match[1]].join("\\n;\\n");
const sourcePath = path.join(outputDir, ".ptd-release-source.js");
const bundlePath = path.join(outputDir, "app.bundle.js");
const outputHtml = html.replace(match[0], '<script src="./app.bundle.js" defer></script>');
fs.writeFileSync(sourcePath, bundleSource, "utf8");
fs.writeFileSync(path.join(outputDir, "index.html"), outputHtml, "utf8");

execFileSync("npx", [
  "--yes", "javascript-obfuscator@4.1.1",
  sourcePath,
  "--output", bundlePath,
  "--compact", "true",
  "--rename-globals", "false",
  "--string-array", "true",
  "--string-array-threshold", "0.35",
  "--control-flow-flattening", "false",
  "--dead-code-injection", "false",
  "--self-defending", "true",
  "--target", "browser-no-eval"
], { stdio: "inherit" });

fs.unlinkSync(sourcePath);
const bundle = fs.readFileSync(bundlePath, "utf8");
if (bundle.length < 10000) throw new Error("Release bundle is unexpectedly small.");
if (fs.existsSync(sourcePath)) throw new Error("Temporary source file was not removed.");
console.log("Commercial browser bundle created; readable parser and QA source files are not included in the buyer package.");
