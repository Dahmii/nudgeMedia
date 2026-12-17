/**
 * Stamp the confirmed production origin into every domain-dependent part of
 * the site, in one pass, so canonical / og:url / sitemap can never drift apart.
 *
 *   node scripts/set-origin.mjs https://nudgemedia.ng
 *
 * Re-running it with a different origin rewrites cleanly; it is idempotent.
 * Pass --clear to strip the domain-dependent tags again.
 *
 * It touches: index.html (canonical, og:url, og:image, twitter:image, JSON-LD
 * url/logo/image), robots.txt (Sitemap:) and sitemap.xml (created).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PAGES = [{ file: "index.html", route: "/" }];
const OG_IMAGE = "/og.jpg";
const LOGO = "/icon-512x512.png";

const raw = process.argv[2];
const clear = process.argv.includes("--clear");

function normalise(input) {
  let url;
  try {
    url = new URL(input);
  } catch {
    die(`not a URL: ${input}`);
  }
  if (url.protocol !== "https:") die("the origin must be https://");
  if (url.username || url.password) die("the origin must not carry credentials");
  if (url.search || url.hash) die("the origin must not carry a query or fragment");
  if (url.pathname !== "/" && url.pathname !== "") die("the origin must not carry a path");
  if (!url.host) die("the origin has no host");
  return `https://${url.host}`;
}

function die(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Everything this script writes sits between these markers, so a re-run
// replaces its own output rather than stacking duplicates.
const START = "<!-- origin:start -->";
const END = "<!-- origin:end -->";

function stampHtml(file, route, origin) {
  const abs = path.join(ROOT, file);
  let html = fs.readFileSync(abs, "utf8");
  const pageUrl = `${origin}${route}`;

  // 1. remove any previous stamp
  html = html.replace(new RegExp(`\\s*${START}[\\s\\S]*?${END}`, "g"), "");

  if (!clear) {
    const block = [
      START,
      `<link rel="canonical" href="${pageUrl}">`,
      `<meta property="og:url" content="${pageUrl}">`,
      `<meta property="og:image" content="${origin}${OG_IMAGE}">`,
      `<meta name="twitter:image" content="${origin}${OG_IMAGE}">`,
      END,
    ].join("\n");
    if (!html.includes("<!-- seo:end -->")) die(`${file} has no <!-- seo:end --> marker`);
    html = html.replace("<!-- seo:end -->", `${block}\n<!-- seo:end -->`);
  }

  // 2. JSON-LD: fill in the url / logo / image that need an absolute origin
  html = html.replace(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    (match, body) => {
      const data = JSON.parse(body.replace(/\\u003c/g, "<"));
      for (const node of data["@graph"]) {
        if (node["@type"] === "ProfessionalService") {
          if (clear) {
            delete node.url;
            delete node.logo;
            delete node.image;
          } else {
            node.url = `${origin}/`;
            node.logo = `${origin}${LOGO}`;
            node.image = `${origin}${OG_IMAGE}`;
          }
        }
        if (node["@type"] === "WebSite") {
          if (clear) delete node.url;
          else node.url = `${origin}/`;
        }
        if (node["@type"] === "WebPage") {
          if (clear) delete node.url;
          else node.url = pageUrl;
        }
      }
      const json = JSON.stringify(data).replace(/</g, "\\u003c");
      return `<script type="application/ld+json">${json}</script>`;
    },
  );

  fs.writeFileSync(abs, html);
  return pageUrl;
}

function writeRobots(origin) {
  const abs = path.join(ROOT, "robots.txt");
  let text = fs.readFileSync(abs, "utf8");
  text = text.replace(/\n*^Sitemap:.*$/gim, "");
  if (!clear) text = `${text.trimEnd()}\n\nSitemap: ${origin}/sitemap.xml\n`;
  else text = `${text.trimEnd()}\n`;
  fs.writeFileSync(abs, text);
}

function writeSitemap(urls) {
  const abs = path.join(ROOT, "sitemap.xml");
  if (clear) {
    if (fs.existsSync(abs)) fs.unlinkSync(abs);
    return;
  }
  const body = urls.map((u) => `  <url>\n    <loc>${u}</loc>\n  </url>`).join("\n");
  fs.writeFileSync(
    abs,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
  );
}

if (clear) {
  const urls = PAGES.map((p) => stampHtml(p.file, p.route, ""));
  writeRobots("");
  writeSitemap(urls);
  console.log("cleared the domain-dependent tags, robots Sitemap line and sitemap.xml");
} else {
  if (!raw) die("usage: node scripts/set-origin.mjs https://your-domain  [--clear]");
  const origin = normalise(raw);
  const urls = PAGES.map((p) => stampHtml(p.file, p.route, origin));
  writeRobots(origin);
  writeSitemap(urls);
  console.log(`origin set to ${origin}`);
  for (const u of urls) console.log(`  canonical / og:url / sitemap loc: ${u}`);
  console.log("now run: node scripts/check-seo.mjs");
}
