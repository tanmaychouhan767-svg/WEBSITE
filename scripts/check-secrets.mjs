/* global process */
import { execFileSync } from "node:child_process";
import { lstatSync, readFileSync } from "node:fs";

const secretPatterns = [
  /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----/,
  /\b(?:gh[pousr]_[a-zA-Z0-9]{30,}|github_pat_[a-zA-Z0-9_]{40,})\b/,
  /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/,
  /\bxox[baprs]-[0-9A-Za-z-]{10,}\b/,
  /\bsk-(?:proj-)?[A-Za-z0-9_-]{32,}\b/,
];

let matches = 0;
const paths = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" }).split("\0").filter(Boolean);
for (const path of paths) {
  if (!lstatSync(path).isFile()) {
    matches++;
    continue;
  }
  const bytes = readFileSync(path);
  if ((/(^|\/)\.env(?:\.|$)/.test(path) && path !== ".env.example") ||
      /\.(?:p12|pfx|key)$/i.test(path) ||
      (!bytes.includes(0) && secretPatterns.some((pattern) => pattern.test(bytes.toString("utf8"))))) {
    matches++;
  }
}
if (matches) {
  process.stderr.write(`Secret scan flagged ${matches} tracked file(s). Review locally. Values were suppressed.\n`);
  process.exitCode = 1;
} else {
  process.stdout.write(`Secret scan checked ${paths.length} tracked files. No configured patterns matched.\n`);
}
