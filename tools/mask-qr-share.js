// Mask the real QR code and Apple private-relay email in the QR share screenshot source.
// Usage: node tools/mask-qr-share.js   (operates on images/source/replaced-8777.png)
const path = require('path');
const sharp = require('C:/Users/elain/imgtool/node_modules/sharp');

const SRC = path.join(__dirname, '..', 'images', 'source', 'replaced-8777.png');
const BACKUP = path.join(__dirname, '..', 'images', 'source', '_replaced-8777-unmasked.png');

(async () => {
  // work from the unmasked backup if it exists so re-running is idempotent
  const fs = require('fs');
  if (!fs.existsSync(BACKUP)) fs.copyFileSync(SRC, BACKUP);
  const base = BACKUP;

  // Email text: orig x 372..985, y 784..848  -> strong blur
  const email = { left: 372, top: 782, width: 614, height: 70 };
  // QR code (inside the white rounded card): orig x 402..786, y 896..1284 -> pixelate + blur
  const qr = { left: 398, top: 892, width: 392, height: 396 };

  const emailBlur = await sharp(base).extract(email).blur(14).toBuffer();
  // pixelate QR: downscale to ~1/26 then upscale nearest
  const smallW = Math.round(qr.width / 44), smallH = Math.round(qr.height / 44);
  const qrPix = await sharp(base).extract(qr).resize(smallW, smallH, { kernel: 'nearest' })
    .resize(qr.width, qr.height, { kernel: 'nearest' }).blur(9).toBuffer();

  await sharp(base)
    .composite([
      { input: emailBlur, left: email.left, top: email.top },
      { input: qrPix, left: qr.left, top: qr.top },
    ])
    .png()
    .toFile(SRC);
  console.log('masked email + QR ->', SRC);
})();
