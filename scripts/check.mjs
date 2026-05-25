import { readFile } from "node:fs/promises";
import { normalizeAuditResult, renderHtmlSnippet, renderSvgBadge } from "../src/index.mjs";

const root = new URL("../", import.meta.url);
const requiredFiles = [
  "package.json",
  "README.md",
  "PRIVACY.md",
  "PUBLISH_BLOCKERS.md",
  "examples/audit-result.json",
  "src/index.mjs",
  "bin/adpages-audit-badge.mjs",
  "scripts/check.mjs",
  "scripts/smoke.mjs"
];
const sourceFiles = [
  "src/index.mjs",
  "bin/adpages-audit-badge.mjs",
  "scripts/smoke.mjs"
];
const bannedPattern = /fetch\s*\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|document\.cookie|setCookie|api[_-]?key\s*[=:]|secret\s*[=:]|token\s*[=:]|exact-match anchor/i;
const errors = [];
const contents = new Map();

for (const file of requiredFiles) {
  const content = await readFile(new URL(file, root), "utf8");
  contents.set(file, content);
  if (!content.trim()) errors.push(`${file} must not be empty`);
}

const packageJson = JSON.parse(contents.get("package.json"));
if (packageJson.name !== "@a1local/adpages-audit-badges") errors.push("package.json must use the public @a1local package name");
if (packageJson.private === true) errors.push("package.json must not be private after public package prep");
if (packageJson.license !== "MIT") errors.push("package.json must use the MIT license for public release");
if (!packageJson.repository?.url?.includes("github.com/a1local/adpages-audit-badges")) {
  errors.push("package.json must include the public GitHub repository URL");
}
if (packageJson.publishConfig?.access !== "public") errors.push("package.json must publish as a public scoped package");
if (!packageJson.bin?.["adpages-audit-badge"]) errors.push("package.json must expose bin");
if (!packageJson.scripts?.check || !packageJson.scripts?.smoke) errors.push("package.json must define check and smoke");

const sample = JSON.parse(contents.get("examples/audit-result.json"));
const normalized = normalizeAuditResult(sample);
if (normalized.score !== 93 || normalized.grade !== "A") errors.push("sample normalization failed");

const svg = renderSvgBadge(sample);
if (!svg.includes("<svg") || !svg.includes("Website QA Score") || /<script/i.test(svg)) errors.push("SVG render failed");

const html = renderHtmlSnippet(sample, { link: "https://example.com/report" });
if (!html.includes("<a href=") || !html.includes("data:image/svg+xml;base64")) errors.push("HTML render failed");

const readme = contents.get("README.md");
for (const token of ["optional", "must not hide backlinks", "Publish Blockers"]) {
  if (!readme.includes(token)) errors.push(`README missing ${token}`);
}

const privacy = contents.get("PRIVACY.md");
for (const token of ["does not make network calls", "does not collect analytics", "does not create or insert backlinks automatically"]) {
  if (!privacy.includes(token)) errors.push(`PRIVACY missing ${token}`);
}

for (const file of sourceFiles) {
  if (bannedPattern.test(contents.get(file))) errors.push(`${file} contains banned pattern`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log("adpages audit badges check ok");
