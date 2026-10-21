// Makes the browser-tab icon: white logo centered on a navy square.
import sharp from "sharp";

const SIZE = 512;

const logo = await sharp("public/logo-white.png")
  .resize({ width: 400 })
  .toBuffer();

await sharp({
  create: { width: SIZE, height: SIZE, channels: 3, background: "#0F2A4A" },
})
  .composite([{ input: logo, gravity: "center" }])
  .png()
  .toFile("src/app/icon.png");

console.log("Wrote src/app/icon.png");
