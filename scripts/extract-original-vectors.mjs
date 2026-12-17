import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vectorDir = path.join(projectRoot, "public", "assets", "vectors");
const assetDir = path.join(projectRoot, "public", "assets");
const sourceUrl = "https://www.sibaq.in/assets/scene.desktop-C9k5p_zo.js";
const selectedGroups = new Set([
  "v12-group", "v19-group", "v22-group", "v24-group",
  "v39-group", "v53-group", "v83-group", "v86-group", "v89-group",
]);

const source = process.env.SOURCE_BUNDLE_FILE
  ? await readFile(process.env.SOURCE_BUNDLE_FILE, "utf8")
  : await (async () => {
      const response = await fetch(sourceUrl);
      if (!response.ok) {
        throw new Error("Unable to fetch original desktop scene module (HTTP " + response.status + ").");
      }
      return response.text();
    })();

const defsMatch = source.match(/defs:\`([\s\S]*?)\`,nodes:\[/);
if (!defsMatch) throw new Error("Unable to extract original desktop SVG definitions.");
const defs = defsMatch[1];
const nodesStart = source.indexOf("nodes:[") + "nodes:[".length;
const nodesEnd = source.indexOf("]};export{R as desktopScene}", nodesStart);
if (nodesStart < "nodes:[".length || nodesEnd < 0) {
  throw new Error("Unable to locate original scene nodes.");
}
const nodeSource = source.slice(nodesStart, nodesEnd);

// Split top-level node objects, ignoring braces inside template-literal SVG markup.
const nodes = [];
let depth = 0;
let inTemplate = false;
let escaped = false;
let nodeStart = -1;
for (let index = 0; index < nodeSource.length; index += 1) {
  const character = nodeSource[index];
  if (inTemplate) {
    if (escaped) escaped = false;
    else if (character === "\\") escaped = true;
    else if (character === "\`") inTemplate = false;
    continue;
  }
  if (character === "\`") { inTemplate = true; continue; }
  if (character === "{") {
    if (depth === 0) nodeStart = index;
    depth += 1;
  } else if (character === "}") {
    depth -= 1;
    if (depth === 0 && nodeStart >= 0) {
      nodes.push(nodeSource.slice(nodeStart, index + 1));
      nodeStart = -1;
    }
  }
}

await mkdir(vectorDir, { recursive: true });
let written = 0;
for (const node of nodes) {
  if (!node.startsWith("{kind:\`svg\`,id:\`")) continue;
  const idMatch = node.match(/^\{kind:\`svg\`,id:\`([^\`]+)\`/);
  if (!idMatch) continue;
  const groupId = idMatch[1];
  if (!selectedGroups.has(groupId)) continue;
  const markup = [...node.matchAll(/markup:\`([\s\S]*?)\`/g)].map((match) => match[1]);
  if (markup.length === 0) continue;
  const svg = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1512" height="5376" viewBox="0 0 1512 5376">',
    "<defs>" + defs + "</defs>",
    ...markup,
    "</svg>",
    "",
  ].join("\n");
  await writeFile(path.join(vectorDir, groupId + ".svg"), svg);
  written += 1;
  console.log("Created " + groupId + ".svg (" + Buffer.byteLength(svg).toLocaleString() + " bytes)");
}

// The source module embeds the bicycle shadow as a base64 WebP data URI.
const shadowMatch = source.match(/var E=\`data:image\/webp;base64,([^\`]+)\`/);
if (shadowMatch) {
  await writeFile(path.join(assetDir, "bike-shadow.webp"), Buffer.from(shadowMatch[1], "base64"));
  console.log("Extracted bike-shadow.webp");
} else {
  console.warn("The inline bike shadow was not present in the downloaded scene module.");
}

const missing = [...selectedGroups].filter(
  (id) => !nodes.some((node) => node.startsWith("{kind:\`svg\`,id:\`" + id + "\`,"))
);
if (missing.length > 0) {
  throw new Error("Source module was missing vector groups: " + missing.join(", "));
}
console.log("Extracted " + written + " original vector overlays.");
