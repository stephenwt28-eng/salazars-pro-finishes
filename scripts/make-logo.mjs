// Turns the client's logo (dark ink on cream paper) into transparent PNGs.
import sharp from "sharp";

const input = "originals/salazarsprofinishes_logo.jpg";

// 1. Build a mask: ink = white, paper = black.
const mask = await sharp(input)
  .greyscale()
  .normalise()
  .negate()
  .linear(2.2, -170) // push the paper texture to black, keep the ink bright
  .toBuffer();

// 2. Paint a solid colour and use the mask as its transparency.
async function makeLogo(color, outFile) {
  const { width, height } = await sharp(input).metadata();
  const solid = await sharp({
    create: { width, height, channels: 3, background: color },
  })
    .joinChannel(mask)
    .png()
    .toBuffer();

  const info = await sharp(solid)
    .trim()
    .resize({ width: 900 })
    .png()
    .toFile(outFile);

  console.log(outFile, info.width + "x" + info.height);
}

await makeLogo("#ffffff", "public/logo-white.png");
await makeLogo("#0F2A4A", "public/logo-navy.png");
