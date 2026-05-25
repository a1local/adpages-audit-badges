#!/usr/bin/env node

import { readFile } from "node:fs/promises";
import { renderHtmlSnippet, renderSvgBadge } from "../src/index.mjs";

const args = parseArgs(process.argv.slice(2));

if (!args.input) {
  console.error("Usage: adpages-audit-badge --input audit-result.json [--format svg|html] [--link https://example.com/report]");
  process.exit(1);
}

const input = JSON.parse(await readFile(args.input, "utf8"));
const format = args.format || "svg";

if (format === "svg") {
  console.log(renderSvgBadge(input));
} else if (format === "html") {
  console.log(renderHtmlSnippet(input, { link: args.link }));
} else {
  console.error(`Unknown format: ${format}`);
  process.exit(1);
}

function parseArgs(argv) {
  const parsed = {};
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--input") parsed.input = argv[++index];
    if (arg === "--format") parsed.format = argv[++index];
    if (arg === "--link") parsed.link = argv[++index];
  }
  return parsed;
}
