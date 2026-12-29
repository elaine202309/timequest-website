// Full-page preview screenshots of the site pages. Usage: node tools/screenshot.js
const fs = require('fs');
const path = require('path');
const puppeteer = require('C:/Users/elain/imgtool/node_modules/puppeteer-core');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, 'preview');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);
const url = (p) => 'file:///' + path.join(ROOT, p).replace(/\\/g, '/').replace(/ /g, '%20') + '?static';

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--hide-scrollbars', '--force-color-profile=srgb'],
  });
  for (const [page, w] of [['index.html', 1440], ['how-to-use.html', 1440], ['support.html', 1440], ['privacy.html', 1440], ['index.html#m', 390]]) {
    const name = page.replace('.html', '').replace('#m', '-mobile');
    const p = await browser.newPage();
    await p.setViewport({ width: w, height: 900, deviceScaleFactor: 1 });
    await p.goto(url(page.split('#')[0]), { waitUntil: 'networkidle0' });
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await new Promise(r => setTimeout(r, 400));
    await p.screenshot({ path: path.join(OUT, name + '.png'), fullPage: true });
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    console.log(name, w + 'x' + h, overflow ? 'HORIZONTAL OVERFLOW!' : 'ok');
    await p.close();
  }
  await browser.close();
})();
