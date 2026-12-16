import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = path.join(projectRoot, "public", "asset-manifest.json");
const outputDir = path.join(projectRoot, "public", "assets");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

await mkdir(outputDir, { recursive: true });

for (const asset of manifest) {
  const outputPath = path.join(outputDir, path.basename(asset.filename));
  const response = await fetch(asset.source_url);
  if (!response.ok) {
    throw new Error(`Failed to download ${asset.filename}: HTTP ${response.status}`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  await writeFile(outputPath, bytes);
  console.log(`Downloaded ${asset.filename} (${bytes.length.toLocaleString()} bytes)`);
}

const envPath = path.join(projectRoot, ".env.local");
let env = "";
try {
  env = await readFile(envPath, "utf8");
} catch {
  // Create the local environment file when it does not exist.
}
if (!/^VITE_ASSET_BASE=/m.test(env)) {
  env = `${env.trim()}${env.trim() ? "\n" : ""}VITE_ASSET_BASE=/assets/\n`;
  await writeFile(envPath, env);
}

console.log("\nAssets are ready. Vite will now load them from /public/assets.");
