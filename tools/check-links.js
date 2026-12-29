// Check local links, assets and anchors across all HTML pages. Usage: node tools/check-links.js
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html'));
const ids = {};
for (const p of pages) {
  const html = fs.readFileSync(path.join(ROOT, p), 'utf8');
  ids[p] = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
}

let errors = 0;
for (const p of pages) {
  const html = fs.readFileSync(path.join(ROOT, p), 'utf8');
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(ref)) continue;
    const [targetRaw, hash] = ref.split('#');
    const target = targetRaw.replace(/\?.*$/, '') || p;
    if (!fs.existsSync(path.join(ROOT, target))) { console.log(`MISSING  ${p} -> ${ref}`); errors++; continue; }
    if (hash && target.endsWith('.html') && ids[target] && !ids[target].has(hash)) {
      console.log(`ANCHOR   ${p} -> ${ref}`); errors++;
    }
  }
}
console.log(errors ? `${errors} problem(s)` : `OK — ${pages.length} pages checked`);
process.exit(errors ? 1 : 0);
