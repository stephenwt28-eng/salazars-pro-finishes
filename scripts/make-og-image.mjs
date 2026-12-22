// Generates public/og-image.jpg — the preview image used when the site link
// is shared on iMessage, social media, Slack, etc.
import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;

const overlay = Buffer.from(`
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#091b33" stop-opacity="0.72" />
      <stop offset="55%" stop-color="#091b33" stop-opacity="0.68" />
      <stop offset="100%" stop-color="#091b33" stop-opacity="0.92" />
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#fade)" />
  <text x="60" y="520" font-family="Georgia, 'Times New Roman', serif" font-size="54" fill="#ffffff">
    Kitchen, Outdoor &amp; Furniture Finishes
  </text>
  <text x="60" y="572" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#9fb0c7" letter-spacing="1">
    SAN DIEGO, CA
  </text>
</svg>
`);

const logo = await sharp("public/logo-white.png")
  .resize({ width: 420 })
  .toBuffer();

await sharp("public/images/kitchens/kitchens-01.webp")
  .resize({ width: WIDTH, height: HEIGHT, fit: "cover" })
  .composite([
    { input: overlay, top: 0, left: 0 },
    { input: logo, top: 56, left: 60 },
  ])
  .jpeg({ quality: 85 })
  .toFile("public/og-image.jpg");

console.log("Wrote public/og-image.jpg");
