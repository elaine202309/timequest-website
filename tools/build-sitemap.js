// Generate sitemap.xml. Usage: node tools/build-sitemap.js
const fs = require('fs');
const path = require('path');

const BASE = 'https://timequest.mxcode.com/';
const pages = ['', 'how-to-use.html', 'support.html', 'privacy.html', 'terms.html'];
const lastmod = new Date().toISOString().slice(0, 10);
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${BASE}${p}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(__dirname, '..', 'sitemap.xml'), xml);
console.log('sitemap.xml written:', pages.length, 'urls');
