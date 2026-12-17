# Nudge Media — SEO implementation for the static-HTML branch

Everything below is self-contained. The Vite plugin, `src/config/site.ts` and
`scripts/prerender.mjs` from `feature/seo` are **not needed** on a static-HTML
branch — hand-written HTML is already crawlable, so the head tags just get
pasted in literally.

This file is untracked, so it survives `git checkout <other-branch>`.

Replace every `https://nudgemedia.com` below with the real production origin
(https, no trailing path). If the domain is not final yet, see
**"If you don't have the domain yet"** at the bottom.

---

## 1. The `<head>` block

Paste this inside `<head>`, right after the `<meta name="viewport">` tag, in
**every** HTML page. The `seo:start` / `seo:end` comments are what the check
script in section 5 looks for — keep them.

```html
    <!-- seo:start -->
    <title>Nudge Media | Stories that nudge.</title>
    <meta name="description" content="Nudge Media is a creative studio for intentional storytelling and cinematic branding, led by creative director Mayowa Adeyeye." />
    <link rel="canonical" href="https://nudgemedia.com/" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Nudge Media" />
    <meta property="og:title" content="Stories that nudge. | Nudge Media" />
    <meta property="og:description" content="A creative studio for intentional storytelling and cinematic branding." />
    <meta property="og:url" content="https://nudgemedia.com/" />
    <meta property="og:image" content="https://nudgemedia.com/og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Nudge Media — Stories that nudge." />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Stories that nudge. | Nudge Media" />
    <meta name="twitter:description" content="A creative studio for intentional storytelling and cinematic branding." />
    <meta name="twitter:image" content="https://nudgemedia.com/og.jpg" />

    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

    <script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Nudge Media","url":"https://nudgemedia.com/","slogan":"Stories that nudge.","description":"Nudge Media is a creative studio for intentional storytelling and cinematic branding.","email":"hello@nudgemedia.com","employee":{"@type":"Person","name":"Mayowa Adeyeye","jobTitle":"Creative Director","image":"https://nudgemedia.com/assets/mayowa.JPG"}}</script>
    <!-- seo:end -->
```

### Rules the original build enforced, so don't break them

- **Exactly one** `<title>` and **exactly one** `<meta name="description">` per page.
- Meta description must be **50–160 characters**. The one above is 126.
- **Exactly one** `application/ld+json` block per page, and it must parse as JSON.
- `canonical`, `og:url` and the sitemap `<loc>` must be **byte-identical**,
  including the trailing slash.
- Canonical must be `https://`.
- No `href="#"` anywhere — use a real target or a `<button type="button">`.
- No `rel="icon"` link with an empty `href`.
- Icon/OG paths are **absolute from the site root** (`/favicon.ico`,
  `https://.../og.jpg`), never relative.

### Per-page variants

If the redesign has more than one page, each page gets its own title,
description, canonical and `og:url`. Keep the JSON-LD Organization block only
on the homepage; other pages can use `WebPage` or nothing.

```html
<title>Work | Nudge Media</title>
<meta name="description" content="Selected film, branding and content work by Nudge Media — cinematic storytelling for brands that want to be remembered." />
<link rel="canonical" href="https://nudgemedia.com/work/" />
<meta property="og:url" content="https://nudgemedia.com/work/" />
<meta property="og:title" content="Work | Nudge Media" />
```

---

## 2. Files to put at the web root

### `robots.txt`

```
User-agent: *
Allow: /

Sitemap: https://nudgemedia.com/sitemap.xml
```

### `sitemap.xml`

Single page:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://nudgemedia.com/</loc>
  </url>
</urlset>
```

Multi-page — one `<url>` per real page, no duplicates, no query strings:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://nudgemedia.com/</loc></url>
  <url><loc>https://nudgemedia.com/work/</loc></url>
  <url><loc>https://nudgemedia.com/about/</loc></url>
</urlset>
```

---

## 3. Assets you must create (these were the gap on `feature/seo`)

| File | Spec | Why |
|---|---|---|
| `og.jpg` | **1200×630**, JPG, under ~300 KB | Link previews on WhatsApp, X, LinkedIn, iMessage. Without it, every share is a bare text link. |
| `favicon.ico` | 32×32 (ideally multi-size 16/32/48) | Browser tab |
| `favicon.svg` | Any square SVG | Crisp tab icon on modern browsers |
| `apple-touch-icon.png` | **180×180** PNG, no transparency | iOS home-screen |

Put them all at the web root so `/og.jpg`, `/favicon.ico` etc. resolve.

Quick way to generate the OG image from an existing asset, if you have
ImageMagick:

```bash
magick assets/bg.jpg -resize 1200x630^ -gravity center -extent 1200x630 -quality 82 og.jpg
```

Favicon from a square source:

```bash
magick logo.png -resize 180x180 apple-touch-icon.png && magick logo.png -define icon:auto-resize=48,32,16 favicon.ico
```

---

## 4. In-body requirements

These matter as much as the head tags, and the static redesign makes them easy
to get wrong.

- **Exactly one `<h1>` per page**, containing the real headline text. If the
  design animates the headline word-by-word, put the full string in a
  visually-hidden span and mark the animated pieces `aria-hidden="true"`:

  ```html
  <h1>
    <span class="sr-only">Stories that nudge.</span>
    <span aria-hidden="true">Stories</span>
    <span aria-hidden="true">that</span>
    <span aria-hidden="true">nudge.</span>
  </h1>
  ```

  with

  ```css
  .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
  ```

- Heading order descends without skipping: `h1` → `h2` → `h3`.
- Landmarks: `<header>`, `<main>`, `<footer>`, and `<section>` per block.
- Every meaningful `<img>` has a descriptive `alt`; purely decorative images get
  `alt=""`. The portrait should read like
  `alt="Mayowa Adeyeye, creative director of Nudge Media"`.
- Every `<img>` and `<video>` carries explicit `width` and `height` (stops
  layout shift, which is a ranking signal).
- Hero image: `fetchpriority="high"`, no `loading="lazy"`. Everything
  below the fold: `loading="lazy" decoding="async"`.
- Videos: `poster="..."`, `preload="metadata"`, `playsinline`. Never
  `preload="auto"` on more than one.
- `<html lang="en">`.
- Interactive things that aren't links are `<button type="button">`, not
  `<div role="button">` and not `<a href="#">`.

---

## 5. Automated check

Drop this at `scripts/check-seo.mjs`. It is the original check, rewritten to
run against plain HTML files instead of `dist/`, with the origin consistency
check always on.

```js
import fs from "node:fs";
import path from "node:path";

// usage: node scripts/check-seo.mjs index.html work/index.html
// or:    node scripts/check-seo.mjs            (checks index.html)
const files = process.argv.slice(2);
const htmlFiles = files.length > 0 ? files : ["index.html"];

const EXPECTED_BRAND = "Nudge Media";
const EXPECTED_EMAIL = "hello@nudgemedia.com";
const REQUIRED_TEXT = ["Stories that nudge.", "Mayowa Adeyeye"];
const REQUIRED_ASSETS = [
  "og.jpg",
  "favicon.ico",
  "apple-touch-icon.png",
  "robots.txt",
  "sitemap.xml",
];

const errors = [];
const warnings = [];

// --- sitemap -------------------------------------------------------------
let sitemapLocs = [];
if (fs.existsSync("sitemap.xml")) {
  const sitemap = fs.readFileSync("sitemap.xml", "utf8");
  sitemapLocs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (sitemapLocs.length === 0) errors.push("sitemap.xml contains no <loc>");
  if (new Set(sitemapLocs).size !== sitemapLocs.length) {
    errors.push("sitemap.xml contains duplicate <loc> entries");
  }
} else {
  errors.push("sitemap.xml is missing");
}

// --- robots --------------------------------------------------------------
if (fs.existsSync("robots.txt")) {
  const robots = fs.readFileSync("robots.txt", "utf8");
  if (!/^\s*Sitemap:\s*https:\/\/\S+\/sitemap\.xml\s*$/im.test(robots)) {
    errors.push("robots.txt has no absolute https Sitemap: line");
  }
  if (/^\s*Disallow:\s*\/\s*$/im.test(robots)) {
    errors.push("robots.txt disallows the whole site");
  }
} else {
  errors.push("robots.txt is missing");
}

// --- required assets -----------------------------------------------------
for (const asset of REQUIRED_ASSETS) {
  if (!fs.existsSync(asset)) errors.push(`${asset} is missing`);
}

// --- per-page ------------------------------------------------------------
for (const file of htmlFiles) {
  const label = file;
  if (!fs.existsSync(file)) {
    errors.push(`${label}: file not found`);
    continue;
  }
  const html = fs.readFileSync(file, "utf8");

  const titles = [...html.matchAll(/<title>([^<]*)<\/title>/gi)];
  if (titles.length !== 1) {
    errors.push(`${label}: expected exactly one <title>, found ${titles.length}`);
  } else if (!titles[0][1].includes(EXPECTED_BRAND)) {
    errors.push(`${label}: title does not contain "${EXPECTED_BRAND}"`);
  } else if (titles[0][1].length > 60) {
    warnings.push(`${label}: title is ${titles[0][1].length} chars, over 60 it gets truncated in results`);
  }

  const descriptions = [
    ...html.matchAll(/<meta\s+name="description"\s+content="([^"]*)"\s*\/?>/gi),
  ];
  if (descriptions.length !== 1) {
    errors.push(`${label}: expected exactly one meta description, found ${descriptions.length}`);
  } else {
    const len = descriptions[0][1].length;
    if (len < 50 || len > 160) {
      errors.push(`${label}: meta description length ${len} is outside 50-160`);
    }
  }

  for (const snippet of REQUIRED_TEXT) {
    if (!html.includes(snippet)) errors.push(`${label}: missing "${snippet}"`);
  }

  const h1s = [...html.matchAll(/<h1\b[^>]*>/gi)];
  if (h1s.length !== 1) {
    errors.push(`${label}: expected exactly one <h1>, found ${h1s.length}`);
  }

  if (!/<html\b[^>]*\blang\s*=\s*["'][^"']+["']/i.test(html)) {
    errors.push(`${label}: <html> has no lang attribute`);
  }

  // JSON-LD: homepage must carry the Organization block
  const jsonLd = [
    ...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi),
  ];
  const isHome = /(^|\/)index\.html$/.test(file) && path.dirname(file) === ".";
  if (isHome) {
    if (jsonLd.length !== 1) {
      errors.push(`${label}: expected one JSON-LD script, found ${jsonLd.length}`);
    } else {
      try {
        const data = JSON.parse(jsonLd[0][1]);
        if (data["@type"] !== "Organization" || data.email !== EXPECTED_EMAIL) {
          errors.push(`${label}: JSON-LD must be an Organization with email ${EXPECTED_EMAIL}`);
        }
      } catch (error) {
        errors.push(`${label}: JSON-LD did not parse: ${error.message}`);
      }
    }
  } else {
    for (const [, body] of jsonLd) {
      try {
        JSON.parse(body);
      } catch (error) {
        errors.push(`${label}: JSON-LD did not parse: ${error.message}`);
      }
    }
  }

  if (/href\s*=\s*["']#["']/i.test(html)) {
    errors.push(`${label}: found href="#"`);
  }

  const iconLinks = [...html.matchAll(/<link\b[^>]*>/gi)].filter((m) =>
    /\brel\s*=\s*["'][^"']*icon/i.test(m[0]),
  );
  if (iconLinks.length === 0) warnings.push(`${label}: no icon link`);
  for (const link of iconLinks) {
    const href = link[0].match(/\bhref\s*=\s*["']([^"']*)["']/i);
    if (!href || href[1].trim() === "") {
      errors.push(`${label}: icon link has an empty href`);
    }
  }

  // images
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  for (const img of imgs) {
    if (!/\balt\s*=/i.test(img)) {
      errors.push(`${label}: <img> without alt: ${img.slice(0, 90)}`);
    }
    if (!/\bwidth\s*=/i.test(img) || !/\bheight\s*=/i.test(img)) {
      warnings.push(`${label}: <img> without width/height: ${img.slice(0, 90)}`);
    }
  }

  // og:image must be absolute
  const ogImage = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i);
  if (!ogImage) {
    errors.push(`${label}: og:image is missing`);
  } else if (!ogImage[1].startsWith("https://")) {
    errors.push(`${label}: og:image must be an absolute https URL`);
  }

  // canonical / og:url / sitemap consistency
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const ogUrl = html.match(/<meta\s+property="og:url"\s+content="([^"]+)"/i);
  if (!canonical) errors.push(`${label}: canonical is missing`);
  if (!ogUrl) errors.push(`${label}: og:url is missing`);
  if (canonical && ogUrl) {
    if (canonical[1] !== ogUrl[1]) {
      errors.push(`${label}: canonical (${canonical[1]}) and og:url (${ogUrl[1]}) differ`);
    }
    if (!canonical[1].startsWith("https://")) {
      errors.push(`${label}: canonical is not an https URL`);
    }
    if (sitemapLocs.length > 0 && !sitemapLocs.includes(canonical[1])) {
      errors.push(`${label}: canonical ${canonical[1]} is not listed in sitemap.xml`);
    }
  }
}

if (warnings.length > 0) {
  console.warn(warnings.map((w) => `warn: ${w}`).join("\n"));
}
if (errors.length > 0) {
  console.error(errors.map((e) => `error: ${e}`).join("\n"));
  process.exit(1);
}
console.log(`SEO check passed (${htmlFiles.length} page(s))`);
```

Run it from the branch root:

```bash
node scripts/check-seo.mjs index.html
```

Wire it into `package.json` if the branch has one:

```json
"scripts": { "seo": "node scripts/check-seo.mjs index.html" }
```

---

## 6. Approved copy

These strings were marked **"PROPOSED — REQUIRES APPROVAL"** in
`src/config/site.ts` and were never signed off. Confirm or change them before
launch, and keep them identical across the head block, JSON-LD and the sitemap.

| Field | Value |
|---|---|
| Site name | Nudge Media |
| Slogan | Stories that nudge. |
| Title | Nudge Media \| Stories that nudge. |
| Meta description | Nudge Media is a creative studio for intentional storytelling and cinematic branding, led by creative director Mayowa Adeyeye. |
| OG title | Stories that nudge. \| Nudge Media |
| OG description | A creative studio for intentional storytelling and cinematic branding. |
| Email | hello@nudgemedia.com |
| Director | Mayowa Adeyeye, Creative Director |

Deliberately left unset in the original, because the real values were never
supplied — do not invent them: street address, phone number, `sameAs` social
profile URLs.

Once you have the social accounts, add them to the JSON-LD:

```json
"sameAs": ["https://instagram.com/...", "https://www.linkedin.com/company/..."]
```

---

## 7. Server / host config

- Serve one canonical host. Redirect `www` → apex (or the reverse) with a
  **301**, and `http` → `https` with a 301. Two reachable hosts means split
  ranking signals.
- Make sure `/sitemap.xml` and `/robots.txt` return `200` with the right
  content type, not the SPA fallback.
- Ensure the host is **not** sending `X-Robots-Tag: noindex` — staging hosts
  (Netlify/Vercel preview, GitHub Pages on a `*.github.io` subpath) often do.

Netlify `_redirects`:

```
http://nudgemedia.com/*   https://nudgemedia.com/:splat   301!
https://www.nudgemedia.com/*  https://nudgemedia.com/:splat  301!
```

---

## 8. Post-deploy verification

```bash
curl -sI https://nudgemedia.com/ | grep -i 'x-robots-tag\|location\|^HTTP'
```

```bash
curl -s https://nudgemedia.com/ | grep -i 'canonical\|og:url\|og:image\|<title>'
```

```bash
curl -sI https://nudgemedia.com/og.jpg https://nudgemedia.com/robots.txt https://nudgemedia.com/sitemap.xml | grep -i '^HTTP\|content-type'
```

Then, by hand:

1. Paste the URL into the **Facebook Sharing Debugger** and **X Card Validator**
   and confirm the 1200×630 image renders.
2. Run the page through **Google Rich Results Test** to confirm the
   Organization JSON-LD is valid.
3. In **Google Search Console**: add the property, verify it, submit
   `sitemap.xml`, then use URL Inspection → *Test live URL* and confirm the
   rendered HTML contains the headline copy.
4. **PageSpeed Insights** on mobile — watch LCP (the hero image) and CLS.

---

## If you don't have the domain yet

Do **not** ship a guessed canonical — a wrong canonical is worse than none.
Until the domain is final:

- Omit `canonical`, `og:url`, `og:image`, `twitter:image` and `url` in the
  JSON-LD, and omit `sitemap.xml` and the `Sitemap:` line.
- Keep `title`, `description`, `og:title`, `og:description`,
  `og:type`, `og:site_name`, `twitter:card`, the icons and the JSON-LD
  Organization block — none of those need the origin.
- Add `<meta name="robots" content="noindex" />` on any staging deploy so the
  preview URL never gets indexed, and remember to remove it at launch.

That is exactly what `feature/seo` does today: it checks for
`VITE_SITE_ORIGIN` and downgrades the missing-canonical error to a warning when
it is unset.
