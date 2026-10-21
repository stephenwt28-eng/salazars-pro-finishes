// Shrinks the client's photos and writes src/data/photos.json
import sharp from "sharp";
import fs from "node:fs";

const MAX = 1600; // longest side, in pixels

// Edit these lists to choose which photos appear and in what order.
// Names match the files in /originals (without .jpeg).
const groups = {
  kitchens: {
    label: "Kitchen finish project",
    files: ["kitchen5-1", "kitchen5-3", "kitchen5-4", "kitchen1", "kitchen2",
      "kitchen3", "kitchen4", "kitchen6"],
  },
  fences: {
    label: "Outdoor wood finish project",
    files: ["outdoors1", "outdoors2", "outdoors3", "outdoors7", "outdoors8",
      "outdoors9", "outdoors12", "outdoors13", "outdoors14", "outdoors17",
      "outdoors4", "outdoors5"],
  },
  furniture: {
    label: "Furniture finish project",
    files: ["furniture1", "furniture2", "furniture3", "furniture4-1",
      "furniture4-2", "furniture5"],
  },
  // Not shown on any page yet. Decide where these belong later.
  other: {
    label: "Finish project",
    files: ["fireplace1", "fireplace2", "fireplace3", "fireplace4",
      "bathroom1", "bathroom2"],
  },
};

// Optional hand-written alt text, saved as { "kitchen5-1": "Description..." }
const altFile = "scripts/alt-text.json";
const alts = fs.existsSync(altFile)
  ? JSON.parse(fs.readFileSync(altFile, "utf8"))
  : {};

const manifest = {};

for (const [group, { label, files }] of Object.entries(groups)) {
  const outDir = `public/images/${group}`;
  fs.mkdirSync(outDir, { recursive: true });
  manifest[group] = [];

  for (const [i, name] of files.entries()) {
    const n = String(i + 1).padStart(2, "0");
    const outFile = `${outDir}/${group}-${n}.webp`;

    const info = await sharp(`originals/${name}.jpeg`)
      .rotate() // respect the phone's orientation
      .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(outFile);

    manifest[group].push({
      src: `/images/${group}/${group}-${n}.webp`,
      width: info.width,
      height: info.height,
      alt: alts[name] ?? `${label}, photo ${i + 1}`,
    });

    console.log(outFile, `${info.width}x${info.height}`, Math.round(info.size / 1024) + " KB");
  }
}

fs.mkdirSync("src/data", { recursive: true });
fs.writeFileSync("src/data/photos.json", JSON.stringify(manifest, null, 2));
console.log("Wrote src/data/photos.json");
