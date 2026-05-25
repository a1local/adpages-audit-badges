import { spawn } from "node:child_process";
import path from "node:path";

const rootPath = decodeURIComponent(new URL("../", import.meta.url).pathname);
const input = path.join(rootPath, "examples/audit-result.json");

const svg = await run(process.execPath, [
  path.join(rootPath, "bin/adpages-audit-badge.mjs"),
  "--input",
  input,
  "--format",
  "svg"
]);
if (!svg.includes("<svg") || !svg.includes("Website QA Score")) {
  throw new Error("SVG smoke output mismatch");
}

const html = await run(process.execPath, [
  path.join(rootPath, "bin/adpages-audit-badge.mjs"),
  "--input",
  input,
  "--format",
  "html",
  "--link",
  "https://example.com/report"
]);
if (!html.includes("<a href=") || !html.includes("data:image/svg+xml;base64")) {
  throw new Error("HTML smoke output mismatch");
}

console.log("adpages audit badges smoke ok");

function run(command, args) {
  return new Promise((resolve, reject) => {
    let stdout = "";
    let stderr = "";
    const child = spawn(command, args);
    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve(stdout);
      else reject(new Error(`${command} exited with ${code}: ${stderr}`));
    });
  });
}
