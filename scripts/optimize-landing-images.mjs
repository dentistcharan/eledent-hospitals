import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const publicDir = path.resolve("public");
const folders = await fs.readdir(publicDir, { withFileTypes: true });
const landingDirs = [];

for (const folder of folders) {
  if (!folder.isDirectory()) continue;
  const landingDir = path.join(publicDir, folder.name);
  try {
    await fs.access(path.join(landingDir, "index.html"));
    landingDirs.push(landingDir);
  } catch {
    // Regular public asset folder, not a standalone landing page.
  }
}

let converted = 0;
let rewritten = 0;

async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(fullPath)));
    else files.push(fullPath);
  }
  return files;
}

for (const landingDir of landingDirs) {
  const files = await walk(landingDir);
  const rasterFiles = files.filter((file) => /\.(?:png|jpe?g)$/i.test(file));

  for (const source of rasterFiles) {
    const output = source.replace(/\.(?:png|jpe?g)$/i, ".webp");
    try {
      await fs.access(output);
    } catch {
      await sharp(source)
        .webp({ quality: 82, alphaQuality: 90, smartSubsample: true })
        .toFile(output);
      converted += 1;
    }
  }

  const availableWebp = new Set(
    rasterFiles.map((source) => source.replace(/\.(?:png|jpe?g)$/i, ".webp")),
  );
  const textFiles = files.filter(
    (file) => path.basename(file) === "index.html" || /\.css$/i.test(file),
  );
  for (const file of textFiles) {
    const original = await fs.readFile(file, "utf8");
    const relativeDirectory = path.dirname(file);
    const updated = original.replace(
      /(["'(])([^"'()]+?)\.(png|jpe?g)(\?[^"'()]*)?(["')])/gi,
      (match, open, assetPath, extension, query = "", close) => {
        if (/^(?:https?:|data:|\/\/)/i.test(assetPath)) return match;
        const decodedPath = assetPath.replace(/%20/g, " ");
        const sourcePath = assetPath.startsWith("/")
          ? path.join(publicDir, decodedPath)
          : path.resolve(relativeDirectory, decodedPath);
        const webpPath = `${sourcePath}.${extension}`.replace(
          /\.(?:png|jpe?g)$/i,
          ".webp",
        );
        return availableWebp.has(webpPath)
          ? `${open}${assetPath}.webp${query}${close}`.replace(
              /\.(png|jpe?g)\.webp/i,
              ".webp",
            )
          : match;
      },
    );

    if (updated !== original) {
      await fs.writeFile(file, updated);
      rewritten += 1;
    }
  }
}

console.log(
  `Optimized ${landingDirs.length} landing pages: ${converted} WebP files created, ${rewritten} HTML/CSS files updated.`,
);
