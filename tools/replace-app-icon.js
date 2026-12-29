// Composite the latest app icon (tools/icon-source.png) into the in-app screenshots
// (the 4 screens that show the TimeQuest logo). Run BEFORE prepare-images.js.
const fs = require('fs');
const path = require('path');
const sharp = require('C:/Users/elain/imgtool/node_modules/sharp');

const SRC_DIR = path.join(__dirname, '..', 'images', 'source');
const ICON = path.join(__dirname, 'icon-source.png');

// [source file, left, top, size]
const slots = [
  ['replaced-8773.png', 452, 565, 276],   // TimeQuest Focus hero icon
  ['replaced-8777.png', 152, 440, 150],   // My QR Code header icon
  ['replaced-8779.png', 470, 501, 240],   // dark pause screen icon
  ['replaced-8778.png', 96, 1651, 114],   // Today's Screen Time list row (matches rebuild-screen-time.js)
];

async function roundedIcon(size) {
  const r = Math.round(size * 116 / 512);
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#fff"/></svg>`);
  const inner = await sharp(ICON).resize(size, size).png().toBuffer();
  return sharp(inner).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
}

(async () => {
  for (const [file, left, top, size] of slots) {
    const icon = await roundedIcon(size);
    const full = path.join(SRC_DIR, file);
    const base = await sharp(full).png().toBuffer();
    await sharp(base).composite([{ input: icon, left, top }]).png().toFile(full);
    console.log('icon ->', file, `${size}px @ (${left},${top})`);
  }
})();
