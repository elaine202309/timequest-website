// Generate website images from source screenshots + icon source
// Run: node tools/prepare-images.js
const fs = require('fs');
const path = require('path');
const sharp = require('C:/Users/elain/imgtool/node_modules/sharp');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'images', 'source');
const IMG = path.join(ROOT, 'images');

const shots = [
  ['IMG_8774.PNG', 'shot-home.webp'],        // Home dashboard
  ['IMG_8775.PNG', 'shot-edit-quest.webp'],  // Edit App Time Quest
  ['replaced-8779.png', 'shot-block-screen.webp'],// Open Instagram? pause screen
  ['replaced-8773.png', 'shot-focus.webp'],       // TimeQuest Focus
  ['IMG_8776.PNG', 'shot-xp-history.webp'],  // XP History
  ['replaced-8778.png', 'shot-screen-time.webp'], // Today's Screen Time
  ['replaced-8777.png', 'shot-qr-share.webp'],    // My QR Code
  ['IMG_8780.PNG', 'shot-quotes.webp'],      // Learn English quote
];

(async () => {
  // Screenshots: keep full aspect ratio (1179x2556 -> 1020x2211), never crop
  for (const [src, out] of shots) {
    const input = path.join(SRC, src);
    if (!fs.existsSync(input)) { console.log('skip missing', src); continue; }
    const dest = path.join(IMG, out);
    await sharp(input).resize({ width: 1020 }).webp({ quality: 82 }).toFile(dest);
    console.log(out, Math.round(fs.statSync(dest).size / 1024) + ' KB');
  }

  // Icon / brand assets (latest icon: tools/icon-source.png, 1024x1024 opaque)
  const ICON = path.join(ROOT, 'tools', 'icon-source.png');
  const maskSvg = (size) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${Math.round(size * 116 / 512)}" fill="#fff"/></svg>`);
  const rounded = async (size, outName) => {
    const inner = await sharp(ICON).resize(size, size).png().toBuffer();
    await sharp(inner).composite([{ input: maskSvg(size), blend: 'dest-in' }]).png().toFile(path.join(IMG, outName));
    console.log(outName);
  };
  await rounded(256, 'logo-mark.png');
  await rounded(192, 'logo-mark-192.png');
  await rounded(32, 'favicon-32.png');
  // apple-touch-icon: opaque full-bleed square (iOS applies the mask)
  await sharp(ICON).resize(180, 180).flatten({ background: '#3FBE80' }).png().toFile(path.join(IMG, 'apple-touch-icon.png'));
  console.log('apple-touch-icon.png');
  console.log('brand assets done');
})();
