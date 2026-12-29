// Replace the app rows in the Today's Screen Time screenshot with US-market apps (no Chinese).
// Row 5 (TimeQuest) is kept. Usage: node tools/rebuild-screen-time.js
const fs = require('fs');
const path = require('path');
const sharp = require('C:/Users/elain/imgtool/node_modules/sharp');
const puppeteer = require('C:/Users/elain/imgtool/node_modules/puppeteer-core');

const SRC_DIR = path.join(__dirname, '..', 'images', 'source');
const SRC = path.join(SRC_DIR, 'replaced-8778.png');
const BASE = path.join(SRC_DIR, '_replaced-8778-base.png');

const ROW0 = 951;   // icon top of first row (in 1179x2556)
const STEP = 175;
const ICON = 114;

const icon = (k, bg) => `<svg width="${ICON}" height="${ICON}" viewBox="0 0 114 114" style="display:block"><defs><clipPath id="c${k}"><rect width="114" height="114" rx="26"/></clipPath>${k === 1 ? '<linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FEDA75"/><stop offset=".28" stop-color="#FA7E1E"/><stop offset=".55" stop-color="#D62976"/><stop offset=".8" stop-color="#962FBF"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient>' : ''}</defs><g clip-path="url(#c${k})">${bg}</g></svg>`;

const notePath = 'M62 18 C64 33 76 43 92 44 L92 60 C82 60 73 56 66 50 L66 74 C66 90 53 102 36 102 C20 102 8 89 8 73 C8 56 20 44 36 44 C39 44 42 44 45 45 L45 61 C42 60 39 59 36 59 C28 59 23 65 23 73 C23 81 28 87 36 87 C44 87 50 81 50 73 L50 18 Z';
const ghostPath = 'M57 20 C41 20 33 31 33 45 C33 50 34 54 32 59 C29 65 21 68 21 72 C21 76 30 76 34 79 C36 83 38 88 44 88 C49 88 51 85 57 85 C63 85 65 88 70 88 C76 88 78 83 80 79 C84 76 93 76 93 72 C93 68 85 65 82 59 C80 54 81 50 81 45 C81 31 73 20 57 20 Z';

const TQ_ICON = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 512 512\" width=\"114\" height=\"114\">\n<rect width=\"512\" height=\"512\" rx=\"116\" fill=\"#3FBE80\"/>\n<circle cx=\"242\" cy=\"234\" r=\"126\" fill=\"none\" stroke=\"#FFF9EE\" stroke-width=\"42\"/>\n<g stroke=\"#FFF9EE\" stroke-width=\"16\" stroke-linecap=\"round\">\n  <path d=\"M242 132 V148\"/><path d=\"M242 324 V340\"/><path d=\"M136 234 H152\"/><path d=\"M332 234 H348\"/>\n</g>\n<path d=\"M242 234 V182\" stroke=\"#FFF9EE\" stroke-width=\"38\" stroke-linecap=\"round\"/>\n<path d=\"M242 234 L290 210\" stroke=\"#FFF9EE\" stroke-width=\"38\" stroke-linecap=\"round\"/>\n<rect x=\"292\" y=\"280\" width=\"164\" height=\"164\" rx=\"82\" fill=\"#3FBE80\"/>\n<rect x=\"310\" y=\"298\" width=\"128\" height=\"128\" rx=\"30\" fill=\"#FFD23F\"/>\n<path d=\"M338 364 l22 22 l40 -46\" fill=\"none\" stroke=\"#1F7A50\" stroke-width=\"20\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>";

const ROWS = [
  { k: 1, name: 'Instagram', icon: icon(1, `<rect width="114" height="114" fill="url(#ig)"/><rect x="29" y="29" width="56" height="56" rx="17" fill="none" stroke="#fff" stroke-width="6.5"/><circle cx="57" cy="57" r="14" fill="none" stroke="#fff" stroke-width="6.5"/><circle cx="77" cy="37" r="4.4" fill="#fff"/>`) },
  { k: 2, name: 'TikTok', icon: icon(2, `<rect width="114" height="114" fill="#000"/><path d="${notePath}" transform="translate(-2.8,-1)" fill="#25F4EE"/><path d="${notePath}" transform="translate(2.8,1.2)" fill="#FE2C55"/><path d="${notePath}" fill="#fff"/>`) },
  { k: 3, name: 'YouTube', icon: icon(3, `<rect width="114" height="114" fill="#fff"/><rect x="12" y="29" width="90" height="56" rx="16" fill="#FF0000"/><path d="M47 42.5 L73 57 L47 71.5 Z" fill="#fff"/>`) },
  { k: 4, name: 'Snapchat', icon: icon(4, `<rect width="114" height="114" fill="#FFFC00"/><path d="${ghostPath}" fill="#fff" stroke="#1b1b1b" stroke-width="3.4" stroke-linejoin="round"/>`) },
  { k: 5, name: null, icon: TQ_ICON },
  { k: 6, name: 'Reddit', icon: icon(6, `<rect width="114" height="114" fill="#FF4500"/><path d="M57 39 L70 25" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="73" cy="21" r="7.5" fill="#fff"/><circle cx="22" cy="62" r="10" fill="#fff"/><circle cx="92" cy="62" r="10" fill="#fff"/><circle cx="22" cy="62" r="4.2" fill="#FF4500"/><circle cx="92" cy="62" r="4.2" fill="#FF4500"/><ellipse cx="57" cy="65" rx="33" ry="27" fill="#fff"/><ellipse cx="45" cy="60" rx="4.6" ry="6" fill="#FF4500"/><ellipse cx="69" cy="60" rx="4.6" ry="6" fill="#FF4500"/><path d="M41 74 Q57 87 73 74" fill="none" stroke="#FF4500" stroke-width="5" stroke-linecap="round"/>`) },
  { k: 7, name: 'X', icon: icon(7, `<rect width="114" height="114" fill="#000"/><path d="M20 22 H38 L94 92 H76 Z" fill="#fff"/><path d="M94 22 H76 L20 92 H38 Z" fill="#fff"/>`) },
  { k: 8, name: 'Spotify', icon: icon(8, `<rect width="114" height="114" fill="#1ED760"/><path d="M28 46 C46 39 69 41 86 51" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M32 62 C47 57 64 58 79 66" fill="none" stroke="#fff" stroke-width="9.5" stroke-linecap="round"/><path d="M36 77 C47 73 60 74 71 80" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`) },
];

const patches = ROWS.map((r) => {
  const top = ROW0 + STEP * (r.k - 1);
  const namePatch = r.name
    ? `<div class="patch" style="left:230px; top:${top + 14}px; width:660px; height:57px;"></div><div class="nm" style="left:251px; top:${top + 12}px;">${r.name}</div>`
    : '';
  return `
  <div class="patch" style="left:82px; top:${top - 10}px; width:146px; height:142px;"></div>
  ${namePatch}
  <div class="ic" style="left:96px; top:${top}px;">${r.icon}</div>`;
}).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 1179px; height: 2556px; background: transparent; }
  .patch { position: absolute; background: #ffffff; }
  .ic { position: absolute; width: 114px; height: 114px; }
  .nm { position: absolute; height: 59px; display: flex; align-items: center;
        font-family: "Segoe UI", -apple-system, Arial, sans-serif; font-weight: 600; font-size: 47px;
        letter-spacing: -0.4px; color: #1c1c1e; line-height: 1; }
</style></head><body>${patches}</body></html>`;

(async () => {
  if (!fs.existsSync(BASE)) fs.copyFileSync(SRC, BASE); // keep the clean base for idempotent re-runs
  const htmlPath = path.join(__dirname, 'preview', '_screen-time-overlay.html');
  if (!fs.existsSync(path.dirname(htmlPath))) fs.mkdirSync(path.dirname(htmlPath));
  fs.writeFileSync(htmlPath, html);

  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--hide-scrollbars', '--force-color-profile=srgb'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1179, height: 2556, deviceScaleFactor: 1 });
  await page.goto('file:///' + htmlPath.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
  const overlay = await page.screenshot({ omitBackground: true });
  await browser.close();

  await sharp(BASE).composite([{ input: overlay, left: 0, top: 0 }]).png().toFile(SRC);
  console.log('screen-time rows replaced ->', SRC);
})();
