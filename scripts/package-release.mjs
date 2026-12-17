// Builds a downloadable PWA bundle for the release.
// Usage: npm run release
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { version } = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
const dist = path.join(root, "dist");
const releaseDir = path.join(root, "release");
const name = `Lisajo-v${version}-web`;

function run(command, args, cwd = root) {
  const result = spawnSync(command, args, { cwd, stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run("npm", ["run", "build"]);
if (!existsSync(path.join(dist, "index.html"))) {
  throw new Error("Build did not produce dist/index.html");
}

mkdirSync(releaseDir, { recursive: true });
const archives = [
  { file: `${name}.zip`, args: ["-r", "-q", path.join(releaseDir, `${name}.zip`), "."] },
  { file: `${name}.tar.gz`, args: ["-czf", path.join(releaseDir, `${name}.tar.gz`), "."] },
];

for (const archive of archives) {
  const target = path.join(releaseDir, archive.file);
  rmSync(target, { force: true });
  run(archive.file.endsWith(".zip") ? "zip" : "tar", archive.args, dist);
}

const checksums = archives
  .map((archive) => {
    const file = path.join(releaseDir, archive.file);
    const hash = createHash("sha256").update(readFileSync(file)).digest("hex");
    return `${hash}  ${archive.file}`;
  })
  .join("\n");
writeFileSync(path.join(releaseDir, "SHA256SUMS.txt"), `${checksums}\n`);

console.log(`\nRelease archives written to ${releaseDir}`);
