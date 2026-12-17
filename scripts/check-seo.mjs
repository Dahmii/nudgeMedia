/**
 * SEO validation for the Nudge Media static site.
 *
 *   node scripts/check-seo.mjs                 # checks index.html
 *   node scripts/check-seo.mjs a.html b.html   # checks the pages you name
 *   SEO_REQUIRE_ORIGIN=1 node scripts/check-seo.mjs
 *
 * Mandatory failures exit 1. Advisory warnings never fail the run.
 *
 * Until the production domain is confirmed, canonical / og:url / og:image /
 * sitemap.xml are expected to be absent and are reported as warnings. Set
 * SEO_REQUIRE_ORIGIN=1 (do this in the release check, after running
 * scripts/set-origin.mjs) to turn those into mandatory failures.
 *
 * LIMITATIONS, so nobody reads a pass as more than it is:
 *  - It parses HTML with regular expressions, not a full HTML parser. It is
 *    reliable on this repository's own hand-written markup and would need a
 *    real parser (e.g. node-html-parser) to be trustworthy on arbitrary HTML.
 *  - It only sees markup present in the static file. Anything injected by
 *    JavaScript at runtime is invisible to it, exactly as it is to a crawler
 *    that does not execute JS. That is deliberate.
 *  - It cannot judge whether copy is accurate, useful or non-duplicated, nor
 *    whether a keyword belongs on a page. It checks mechanics only.
 *  - It does not fetch the network: redirects, HTTP status, X-Robots-Tag
 *    headers and real Core Web Vitals must be verified against a deployment.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const args = process.argv.slice(2).filter((a) => !a.startsWith("-"));
const pages = args.length > 0 ? args : ["index.html"];
const REQUIRE_ORIGIN = process.env.SEO_REQUIRE_ORIGIN === "1";

const BRAND = "Nudge Media";
const EMAIL = "nudgemediang@gmail.com";
const PHONE = "+2348101040789";
// Values that must never reach production. The domain below was the example
// used in the planning doc and is not Nudge Media's confirmed domain.
const PLACEHOLDERS = [
  "nudgemedia.com",
  "example.com",
  "localhost",
  "TODO",
  "FIXME",
  "lorem ipsum",
  "PROPOSED — REQUIRES APPROVAL",
];

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);
const rel = (f) => path.relative(ROOT, path.resolve(f)) || f;

const read = (f) => fs.readFileSync(path.resolve(ROOT, f), "utf8");
const exists = (f) => fs.existsSync(path.resolve(ROOT, f));

/* ---------------------------------------------------------- site-wide --- */

const REQUIRED_ASSETS = [
  "og.jpg",
  "favicon.ico",
  "apple-touch-icon.png",
  "icon-192x192.png",
  "icon-512x512.png",
  "site.webmanifest",
  "robots.txt",
];
for (const asset of REQUIRED_ASSETS) {
  if (!exists(asset)) err(`${asset}: referenced asset is missing from the site root`);
}

if (exists("site.webmanifest")) {
  try {
    const m = JSON.parse(read("site.webmanifest"));
    for (const icon of m.icons ?? []) {
      const p = icon.src.replace(/^\//, "");
      if (!exists(p)) err(`site.webmanifest: icon ${icon.src} does not exist`);
    }
  } catch (e) {
    err(`site.webmanifest: did not parse (${e.message})`);
  }
}

let sitemapLocs = [];
if (exists("sitemap.xml")) {
  const xml = read("sitemap.xml");
  if (!/^<\?xml/.test(xml.trim())) err("sitemap.xml: missing XML declaration");
  sitemapLocs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (sitemapLocs.length === 0) err("sitemap.xml: contains no <loc> entries");
  if (new Set(sitemapLocs).size !== sitemapLocs.length) {
    err("sitemap.xml: contains duplicate <loc> entries");
  }
  for (const loc of sitemapLocs) {
    if (!loc.startsWith("https://")) err(`sitemap.xml: <loc> is not an https URL: ${loc}`);
  }
} else if (REQUIRE_ORIGIN) {
  err("sitemap.xml is missing (run scripts/set-origin.mjs)");
} else {
  warn("sitemap.xml absent: the production domain is not set yet");
}

if (exists("robots.txt")) {
  const robots = read("robots.txt");
  if (/^\s*Disallow:\s*\/\s*$/im.test(robots)) {
    err("robots.txt: disallows the entire site");
  }
  for (const blocked of [".css", ".js", "/media"]) {
    if (new RegExp(`^\\s*Disallow:.*${blocked.replace(".", "\\.")}`, "im").test(robots)) {
      err(`robots.txt: blocks ${blocked}, which search engines need in order to render the page`);
    }
  }
  const sitemapLine = robots.match(/^\s*Sitemap:\s*(\S+)\s*$/im);
  if (sitemapLine) {
    if (!sitemapLine[1].startsWith("https://")) {
      err("robots.txt: the Sitemap line must be an absolute https URL");
    }
  } else if (REQUIRE_ORIGIN) {
    err("robots.txt: no Sitemap line (run scripts/set-origin.mjs)");
  } else {
    warn("robots.txt has no Sitemap line: the production domain is not set yet");
  }
}

/* -------------------------------------------------------------- pages --- */

const seenTitles = new Map();
const seenDescriptions = new Map();

for (const page of pages) {
  const label = rel(page);
  if (!exists(page)) {
    err(`${label}: file not found`);
    continue;
  }
  const html = read(page);
  const dir = path.dirname(path.resolve(ROOT, page));

  /* -- language -- */
  const lang = html.match(/<html\b[^>]*\blang\s*=\s*["']([^"']+)["']/i);
  if (!lang) err(`${label}: <html> has no lang attribute`);

  /* -- title -- */
  const titles = [...html.matchAll(/<title>([\s\S]*?)<\/title>/gi)];
  if (titles.length !== 1) {
    err(`${label}: expected exactly one <title>, found ${titles.length}`);
  } else {
    const t = titles[0][1].trim();
    if (!t) err(`${label}: <title> is empty`);
    if (!t.includes(BRAND)) warn(`${label}: <title> does not contain "${BRAND}"`);
    if (t.length > 65) {
      warn(`${label}: <title> is ${t.length} characters; search results usually truncate past ~60`);
    }
    if (seenTitles.has(t)) err(`${label}: duplicate <title>, same as ${seenTitles.get(t)}`);
    else seenTitles.set(t, label);
  }

  /* -- description -- */
  const descs = [...html.matchAll(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']\s*\/?>/gi)];
  if (descs.length !== 1) {
    err(`${label}: expected exactly one meta description, found ${descs.length}`);
  } else {
    const d = descs[0][1].trim();
    if (!d) err(`${label}: meta description is empty`);
    if (d.length < 50 || d.length > 165) {
      warn(`${label}: meta description is ${d.length} characters; ~50-160 reads best in results`);
    }
    if (seenDescriptions.has(d)) {
      err(`${label}: duplicate meta description, same as ${seenDescriptions.get(d)}`);
    } else seenDescriptions.set(d, label);
  }

  /* -- indexing directives -- */
  const robotsMetas = [...html.matchAll(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/gi)]
    .map((m) => m[1].toLowerCase());
  if (robotsMetas.length > 1) err(`${label}: more than one <meta name="robots">`);
  for (const content of robotsMetas) {
    if (content.includes("noindex")) {
      err(`${label}: <meta name="robots"> is set to noindex; this page would be dropped from search`);
    }
  }

  /* -- headings -- */
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1s.length !== 1) err(`${label}: expected exactly one <h1>, found ${h1s.length}`);
  else if (!h1s[0][1].replace(/<[^>]*>/g, "").trim()) err(`${label}: the <h1> has no text`);

  const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  for (let i = 1; i < levels.length; i += 1) {
    if (levels[i] - levels[i - 1] > 1) {
      err(`${label}: heading level jumps from h${levels[i - 1]} to h${levels[i]}; levels must not be skipped`);
      break;
    }
  }

  /* -- landmarks -- */
  if (!/<main\b/i.test(html)) err(`${label}: no <main> landmark`);
  if (!/<header\b/i.test(html)) warn(`${label}: no <header> landmark`);
  if (!/<footer\b/i.test(html)) warn(`${label}: no <footer> landmark`);

  /* -- images (static markup only; JS templates are skipped) -- */
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)]
    .map((m) => m[0])
    .filter((tag) => !tag.includes("${"));
  for (const tag of imgs) {
    const src = tag.match(/\bsrc\s*=\s*["']([^"']*)["']/i)?.[1];
    const short = src ?? tag.slice(0, 70);
    if (!/\balt\s*=/i.test(tag)) err(`${label}: <img> has no alt attribute: ${short}`);
    if (!/\bwidth\s*=/i.test(tag) || !/\bheight\s*=/i.test(tag)) {
      warn(`${label}: <img> has no width/height, which can cause layout shift: ${short}`);
    }
    if (src && !/^(https?:)?\/\//.test(src) && !src.startsWith("data:")) {
      const target = src.startsWith("/")
        ? path.join(ROOT, src.slice(1))
        : path.join(dir, src);
      if (!fs.existsSync(target)) err(`${label}: <img src="${src}"> does not exist on disk`);
    }
  }

  const lazyHero = imgs.filter((t) => /fetchpriority\s*=\s*["']high["']/i.test(t) && /loading\s*=\s*["']lazy["']/i.test(t));
  if (lazyHero.length) err(`${label}: an image is both fetchpriority="high" and loading="lazy"`);
  const priority = imgs.filter((t) => /fetchpriority\s*=\s*["']high["']/i.test(t));
  if (priority.length > 1) {
    warn(`${label}: ${priority.length} images use fetchpriority="high"; prioritising everything prioritises nothing`);
  }

  /* -- local asset references in link/script tags -- */
  for (const m of html.matchAll(/<link\b[^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*>/gi)) {
    const href = m[1];
    if (/^(https?:)?\/\//.test(href) || href.startsWith("data:") || href.startsWith("#")) continue;
    const target = href.startsWith("/") ? path.join(ROOT, href.slice(1)) : path.join(dir, href);
    if (!fs.existsSync(target)) err(`${label}: <link href="${href}"> does not exist on disk`);
    if (/\brel\s*=\s*["'][^"']*icon/i.test(m[0]) && !href.trim()) {
      err(`${label}: icon link has an empty href`);
    }
  }

  /* -- internal anchors resolve -- */
  const ids = new Set([...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]));
  for (const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["'](#[^"']*)["']/gi)) {
    const href = m[1];
    if (href === "#") {
      err(`${label}: found href="#", which is a dead placeholder link`);
      continue;
    }
    const id = href.slice(1);
    if (!ids.has(id)) err(`${label}: link to ${href} but no element has that id`);
  }

  /* -- Open Graph / social -- */
  const need = [
    ["og:type", /<meta\s+property=["']og:type["']/i],
    ["og:title", /<meta\s+property=["']og:title["']/i],
    ["og:description", /<meta\s+property=["']og:description["']/i],
    ["og:site_name", /<meta\s+property=["']og:site_name["']/i],
    ["og:image:alt", /<meta\s+property=["']og:image:alt["']/i],
    ["twitter:card", /<meta\s+name=["']twitter:card["']/i],
  ];
  for (const [name, re] of need) {
    if (!re.test(html)) err(`${label}: ${name} is missing`);
  }

  const ogImage = html.match(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i);
  if (ogImage) {
    if (!ogImage[1].startsWith("https://")) {
      err(`${label}: og:image must be an absolute https URL, found "${ogImage[1]}"`);
    }
  } else if (REQUIRE_ORIGIN) {
    err(`${label}: og:image is missing (run scripts/set-origin.mjs)`);
  } else {
    warn(`${label}: og:image omitted: the production domain is not set yet, so link previews show no image`);
  }

  /* -- canonical / og:url / sitemap agreement -- */
  const canonical = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i)?.[1];
  const ogUrl = html.match(/<meta\s+property=["']og:url["']\s+content=["']([^"']+)["']/i)?.[1];
  if (canonical && ogUrl) {
    if (canonical !== ogUrl) {
      err(`${label}: canonical (${canonical}) and og:url (${ogUrl}) disagree`);
    }
    if (!canonical.startsWith("https://")) err(`${label}: canonical is not an https URL`);
    if (sitemapLocs.length && !sitemapLocs.includes(canonical)) {
      err(`${label}: canonical ${canonical} is not listed in sitemap.xml`);
    }
  } else if (canonical || ogUrl) {
    err(`${label}: canonical and og:url must be set together (got canonical=${canonical}, og:url=${ogUrl})`);
  } else if (REQUIRE_ORIGIN) {
    err(`${label}: canonical and og:url are missing (run scripts/set-origin.mjs)`);
  } else {
    warn(`${label}: canonical and og:url omitted: the production domain is not set yet`);
  }

  /* -- structured data -- */
  const blocks = [...html.matchAll(/<script\s+type=["']application\/ld\+json["']\s*>([\s\S]*?)<\/script>/gi)];
  if (blocks.length === 0) err(`${label}: no JSON-LD structured data`);
  const types = [];
  for (const [, body] of blocks) {
    let data;
    try {
      data = JSON.parse(body.replace(/\\u003c/g, "<"));
    } catch (e) {
      err(`${label}: JSON-LD did not parse (${e.message})`);
      continue;
    }
    const nodes = data["@graph"] ?? [data];
    for (const node of nodes) {
      types.push(node["@type"]);
      if (!node["@type"]) err(`${label}: a JSON-LD node has no @type`);
      if (node["@type"] === "ProfessionalService" || node["@type"] === "Organization") {
        if (node.email && node.email !== EMAIL) {
          err(`${label}: JSON-LD email ${node.email} does not match the site (${EMAIL})`);
        }
        if (node.telephone && node.telephone.replace(/\s/g, "") !== PHONE) {
          err(`${label}: JSON-LD telephone ${node.telephone} does not match the site (${PHONE})`);
        }
        for (const key of ["url", "logo", "image"]) {
          if (node[key] && !String(node[key]).startsWith("https://")) {
            err(`${label}: JSON-LD ${node["@type"]}.${key} must be an absolute https URL`);
          }
        }
      }
    }
  }
  const dupes = types.filter((t, i) => types.indexOf(t) !== i);
  if (dupes.length) warn(`${label}: duplicate JSON-LD @type values: ${[...new Set(dupes)].join(", ")}`);

  /* -- business facts agree between the markup and the schema -- */
  if (!html.includes(EMAIL)) warn(`${label}: the contact email ${EMAIL} does not appear in the page body`);

  /* -- placeholders -- */
  for (const token of PLACEHOLDERS) {
    const re = new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    if (re.test(html)) err(`${label}: contains the placeholder value "${token}"`);
  }
}

/* ------------------------------------------------------------- report --- */

if (warnings.length) console.warn(warnings.map((w) => `warn:  ${w}`).join("\n"));
if (errors.length) {
  console.error(errors.map((e) => `error: ${e}`).join("\n"));
  console.error(`\n${errors.length} error(s), ${warnings.length} warning(s)`);
  process.exit(1);
}
console.log(
  `SEO check passed: ${pages.length} page(s), ${warnings.length} warning(s)` +
    (REQUIRE_ORIGIN ? " [origin required]" : " [origin not required yet]"),
);
