import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = path.join(projectRoot, "public", "asset-manifest.json");
const outputDir = path.join(projectRoot, "public", "assets");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

async function download(url, outputPath, label) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download ${label}: HTTP ${response.status}`);
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, bytes);
  console.log(`Downloaded ${label} (${bytes.length.toLocaleString()} bytes)`);
}

await mkdir(outputDir, { recursive: true });

for (const item of manifest) {
  await download(item.source_url, path.join(outputDir, path.basename(item.filename)), item.filename);
}

// These font URLs are referenced by the public stylesheet on the source site.
const fonts = [
  ["AZURIO/AzurioTrial-Light.otf", "https://www.sibaq.in/fonts/AZURIO/AzurioTrial-Light.otf"],
  ["AZURIO/AzurioTrial-Regular.otf", "https://www.sibaq.in/fonts/AZURIO/AzurioTrial-Regular.otf"],
  ["AZURIO/AzurioTrial-Medium.otf", "https://www.sibaq.in/fonts/AZURIO/AzurioTrial-Medium.otf"],
  ["AZURIO/AzurioTrial-Semibold.otf", "https://www.sibaq.in/fonts/AZURIO/AzurioTrial-Semibold.otf"],
  ["AZURIO/AzurioTrial-Bold.otf", "https://www.sibaq.in/fonts/AZURIO/AzurioTrial-Bold.otf"],
  ["AZURIO/AzurioTrial-Black.otf", "https://www.sibaq.in/fonts/AZURIO/AzurioTrial-Black.otf"],
  ["BABYDOLL/BabyDoll.ttf", "https://www.sibaq.in/fonts/BABYDOLL/BabyDoll.ttf"],
];

const viteFontDir = path.join(projectRoot, "src", "fonts");
await mkdir(viteFontDir, { recursive: true });
for (const [relativePath, url] of fonts) {
  const publicFontPath = path.join(outputDir, "fonts", relativePath);
  await download(url, publicFontPath, relativePath);
  const fontBytes = await readFile(publicFontPath);
  await writeFile(path.join(viteFontDir, path.basename(relativePath)), fontBytes);
}

const assetBase = process.env.GITHUB_ACTIONS ? "/fest-web/assets/" : "/assets/";
await writeFile(path.join(projectRoot, ".env.local"), `VITE_ASSET_BASE=${assetBase}\n`);

console.log(`\nOriginal illustration assets and fonts are ready. Asset base: ${assetBase}`);
