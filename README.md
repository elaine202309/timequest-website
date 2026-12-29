# TimeQuest — official website

Static marketing site for **TimeQuest** (iPhone screen time control & focus app).
No framework, no build step for the site itself — plain HTML / CSS / JS.

## Deployment

- GitHub repo: https://github.com/elaine202309/timequest-website (public, main, root)
- GitHub Pages: https://elaine202309.github.io/timequest-website/ (auto-deploys on push to main)
- Custom domain `timequest.mxcode.com` not bound yet — add a `CNAME` file + DNS record, then the canonical/OG URLs already match it.

## Local preview

```bash
node tools/serve.js 8145      # http://localhost:8145/
```

Add `?static` to any URL to disable the scroll reveal animation (handy for full-page screenshots).

## Pages

| File | What it is |
|---|---|
| `index.html` | Hero, fact strip, 6 features, showcases (App Time Quests / pause screen / focus / daily quests + XP + friends / Learn English), how it works, FAQ, CTA |
| `how-to-use.html` | 8-step guide with real screenshots + tips & troubleshooting (sticky TOC) |
| `support.html` | Email support card, quick links, support FAQ (quests, XP, QR, subscriptions, refunds) |
| `privacy.html` | Privacy Policy (last updated 2026-12-29) |
| `terms.html` | Terms of Use (last updated 2026-12-29) |
| `404.html` | Not-found page |
| `robots.txt`, `sitemap.xml`, `llms.txt` | SEO / crawler files (canonical base `https://timequest.mxcode.com/`) |

## Brand

- Icon: bright green `#3FBE80` squircle + cream outline clock + XP-yellow `#FFD23F` rounded-square check badge, deep green check `#1F7A50`.
  Latest icon: `Desktop/AI TOOLS/TimeQuest/logo-concepts-v3/icons/icon.png` (1024×1024, 3D render variant of the original composition), copied to `tools/icon-source.png`; `prepare-images.js` builds logo-mark.png / logo-mark-192.png / favicon-32.png / apple-touch-icon.png from it and `replace-app-icon.js` swaps it into the in-app screenshots.
- Site colors: ink `#241F3D`, muted `#5E5879`, green `#2E9E66` / `#3FBE80` / `#1F7A50`, lavender `#F1E9FF`, pink `#FCE6F2`, yellow `#FFD23F`, coral `#EF6053`, purple `#6B5CE7`, sky `#4FA8EE`.
- Screenshots are the real app screens (1179×2556 → 1020×2211 WebP, full aspect ratio, never cropped).

## Tools

```bash
node tools/replace-app-icon.js # composite tools/icon-source.png (latest 3D icon) into the 4 in-app screenshots (run before prepare-images.js)
node tools/mask-qr-share.js    # blur the private-relay email + mosaic the QR code in images/source/replaced-8777.png (idempotent, works from _replaced-8777-unmasked.png)
node tools/rebuild-screen-time.js # replace the Screen Time list rows with US apps (Instagram/TikTok/YouTube/Snapchat/Reddit/X/Spotify; TimeQuest row redrawn with final logo)
node tools/prepare-images.js   # images/source/* -> images/shot-*.webp (1020 wide, WebP q82) + logo/favicon/apple-touch-icon
node tools/render-og.js        # tools/og-card.html -> images/og-cover.png (1200×630)
node tools/check-links.js      # verify local links, assets and anchors
node tools/build-sitemap.js    # regenerate sitemap.xml
node tools/screenshot.js       # full-page previews -> tools/preview/*.png (desktop + 390px mobile)
```

Dependencies are loaded from the shared `C:/Users/elain/imgtool/node_modules` (sharp, puppeteer-core, qrcode) — not installed in this repo.

Mapping in `prepare-images.js`:

| Source (`images/source/`) | Output | Used on |
| IMG_8774 Home | `shot-home.webp` | guide step 2 |
| IMG_8775 Edit App Time Quest | `shot-edit-quest.webp` | home showcase 1, guide step 1 |
| replaced-8779.png (logo swapped) pause | `shot-block-screen.webp` | dark showcase, guide step 3 |
| replaced-8773.png (logo swapped) Focus | `shot-focus.webp` | hero, showcase 3, OG card, guide step 4 |
| IMG_8776 XP History | `shot-xp-history.webp` | bento card 2, guide step 5 |
| replaced-8778.png (logo + US app rows) | `shot-screen-time.webp` | bento card 1, OG card, guide step 6 |
| replaced-8777.png (logo swapped, email + QR masked) | `shot-qr-share.webp` | bento card 3, guide step 7 |
| IMG_8780 Quote page | `shot-quotes.webp` | Learn English showcase, guide step 8 |

## Before going live — TODO / verify

1. ~~App Store URL~~ — done: `https://apps.apple.com/us/app/timequest-screen-time-control/id6848152499` (App Store ID 6848152499) is used on every CTA and in the JSON-LD `installUrl`.
2. **Domain** — canonical / OG / sitemap / robots / llms currently point to `https://timequest.mxcode.com/`. Add a `CNAME` file with `timequest.mxcode.com` when the GitHub Pages repo + DNS are ready (repo name suggestion: `timequest-website`).
3. **Support email** — `support@mxcode.com` is used on support/privacy/terms; confirm it's monitored.
4. **Pricing / subscription wording** — marketing pages intentionally do NOT mention price or a subscription tier. Support/Privacy/Terms use neutral "if you purchased a subscription" wording. Adjust if TimeQuest is free-only or has a Pro tier.
5. **Privacy Policy / Terms are drafts** — pending legal review. Verify against the real build: Screen Time access wording, Sign in with Apple, what's synced for friends (profile, shared quests, coins/XP, likes), diagnostics, website hosting logs. Governing law is written as PRC — confirm the legal entity.
6. **Analytics** — no GTM/GA4 installed yet (unlike the other mxcode sites). Add the container ID to every `<head>` and disclose it in the Privacy Policy if wanted.
7. **Device claims** — only iPhone is mentioned ("no Android version"). Confirm iPad is not targeted; if a universal app, update support FAQ and copy.
8. **App Store screenshots / captions** — not produced yet.
9. When editing `css/style.css`, bump `css/style.css?v=YYYYMMDD` on every page (Cloudflare edge caches CSS for 4h).

## Notes

- No `loading="lazy"` on screenshots: keeps full-page screenshots and first render complete; images are already small (37–77 KB WebP).
- `images/source/` and `tools/preview/` are gitignored.
- Footer carries the independence disclaimer: not affiliated with Apple, Instagram or any app shown in screenshots.
