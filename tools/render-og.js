// Render tools/og-card.html -> images/og-cover.png (1200x630)
const path = require('path');
const puppeteer = require('C:/Users/elain/imgtool/node_modules/puppeteer-core');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--hide-scrollbars', '--force-color-profile=srgb'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  await page.goto('file:///' + path.join(__dirname, 'og-card.html').replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(__dirname, '..', 'images', 'og-cover.png') });
  await browser.close();
  console.log('og-cover.png written');
})();
