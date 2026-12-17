# SEO audit — `new-version`

Audited 17 December 2026 against `index.html` at commit on branch `new-version`,
the keyword spreadsheet (`NudgeMedia SEO keyword list.xlsx`, found in
`~/Downloads`, not in the repository) and `SEO-PORTABLE.md`.

## Site shape as found

| | |
|---|---|
| Architecture | One hand-written `index.html` (845 lines), `media/`, `vercel.json`. No build step, no framework. |
| Hosting | Vercel, `outputDirectory: "."`, empty build command — the repo is served as-is. |
| Routes | A single page with in-page anchors: `#top`, `#clients`, `#work`, `#services`, `#process`, `#about`, `#contact`. No sub-pages. |
| Production domain | `https://www.nudgemediang.com` — confirmed 17 Dec 2026. The apex 308-redirects to `www`, so **www is canonical**. |

## Findings

Severity: **high** = costs organic visibility or risks mis-indexing now;
**medium** = real but bounded; **low** = polish.

| # | Severity | Finding | Status |
|---|---|---|---|
| 1 | High | Title was `Nudge Media website` — no keyword, no location, no value proposition. | **Fixed** |
| 2 | High | No meta description at all, so search engines wrote their own snippet. | **Fixed** |
| 3 | High | No canonical URL. With `www`/apex and `http`/`https` variants all reachable, ranking signals split. | **Fixed** |
| 4 | High | No Open Graph or Twitter Card tags. Every share on WhatsApp — the primary channel for this business — rendered as a bare link. | **Fixed** |
| 5 | High | No structured data. Search engines and AI assistants had no machine-readable statement of what the business is, where it is, or what it sells. | **Fixed** |
| 6 | High | Services, the client logo wall and the project list were injected by JavaScript into empty containers. Google renders JS on a deferred second pass; most AI crawlers do not run JS at all. The page's entire commercial content was invisible in the initial HTML response. | **Fixed** |
| 7 | High | No `sitemap.xml` and no `Sitemap:` line in robots — in fact no `robots.txt` in the repository. Both also returned **404 in production**. | **Fixed** |
| 8 | Medium | No `<main>` landmark; the sticky bar was a plain `<div>`, not `<header>`. | **Fixed** |
| 9 | Medium | Heading order ran `h1` → `h3` → `h2`: the five fan cards used `<h3>` before the first `<h2>`. | **Fixed** — the fan cards are labels, not section headings, so they are now `<b>` with identical styling. |
| 10 | Medium | Favicon was `media/logo-mark.png` — a 132×121 non-square PNG. No `.ico`, no apple-touch-icon, no manifest. | **Fixed** |
| 11 | Medium | Six static `<img>` elements carried no `width`/`height`, so each reserved no space before loading (layout shift). | **Fixed** — all 41 static images now carry intrinsic dimensions. |
| 12 | Medium | No explicit LCP priority. `media/hero.jpg` is 1400×2100 and sits in the opening viewport. | **Fixed** — `fetchpriority="high"`, and it is the only image with it. |
| 13 | Medium | `<a href="#">` on the two "send brief" buttons: dead links until JavaScript rewrote them. | **Fixed** — they now carry the real WhatsApp and mailto targets as their base state. |
| 14 | Low | `.fan` was a `<div>` carrying `aria-label`, which assistive technology ignores on a generic element. | **Fixed** — it is now `<nav aria-label="Work categories">`. |
| 15 | Low | `<html lang="en">` with no region. | **Fixed** — `en-NG`. |
| 16 | Low | `<meta name="claude:search">` is an artifact-platform hint with no meaning on a public site. | **Left in place** — harmless, no SEO effect. Remove it if you want the head tidy. |

## Conflicts found between the two reference documents and the site

Resolved in favour of what the live site actually says, because that is the
verifiable source.

| Item | Spreadsheet / `SEO-PORTABLE.md` | Site | Used |
|---|---|---|---|
| Brand name | `NudgeMedia` (one word) | `Nudge Media`, logo and footer read "Nudge Media Creativity Venture" | **Nudge Media** |
| Email | `hello@nudgemedia.com` (`SEO-PORTABLE.md`) | `nudgemediang@gmail.com` | **nudgemediang@gmail.com** |
| Director | `Mayowa Adeyeye` (`SEO-PORTABLE.md`) | `Oluwamayowa Adeyeye` | **Oluwamayowa Adeyeye** |
| Domain | `https://nudgemedia.com` used as an example | `www.nudgemediang.com` | **https://www.nudgemediang.com** |
| Proposed H1 | "Creative agency in Lagos for brands that want to be seen" | "Stories that nudge. Brands people remember." | **Site's own H1 kept.** See `SEO-CONTENT-PLAN.md`. |
| Pricing page | `/pricing` targeting price keywords | no approved pricing exists | **Deferred** |

`SEO-PORTABLE.md` was written against the old React branch and carries two
business facts that are wrong for this site (the email and the director's
name) plus `nudgemedia.com` as an example domain. It is superseded by
`SEO-IMPLEMENTATION.md` and should be deleted so nobody implements from it.

## Where the keyword strategy cannot be satisfied yet

The spreadsheet plans twelve URLs. The site has one. Nine of those twelve pages
(every service page, pricing and blog) need substantial written content that
does not exist and that cannot be invented without misrepresenting the
business. Creating them now from the one or two sentences per service that the
site currently holds would produce exactly the thin, near-duplicate pages that
hurt rather than help.

Consequence, stated plainly: **service-and-location keywords such as "video
production company in Lagos" are currently competing from a single homepage
section.** That is materially weaker than a dedicated page. The content needed
to fix it is specified in `SEO-CONTENT-PLAN.md`.

## Release blockers

**None remaining in the repository.** The production domain was confirmed as
`https://www.nudgemediang.com` on 17 December 2026 and stamped in;
`SEO_REQUIRE_ORIGIN=1 node scripts/check-seo.mjs` passes with 0 warnings.

Everything below still needs doing, but none of it blocks deploying.

### Checked against production on 17 December 2026

| Check | Result |
|---|---|
| `https://nudgemediang.com` | 308 → `https://www.nudgemediang.com/` |
| `http://nudgemediang.com` | 308 → `https://nudgemediang.com/`, then → www. A two-hop chain; harmless, handled by Vercel |
| `https://www.nudgemediang.com` | 200 |
| `X-Robots-Tag` on production | Not present — good |
| `/robots.txt` | **404** |
| `/sitemap.xml` | **404** |
| Deployed `<title>` | `Nudge Media website` — the old, unoptimised page is still live |
| Media cache headers | `public, max-age=0, must-revalidate` — every image revalidated on every repeat visit |

> **The sitemap reportedly submitted to Google Search Console and Bing is
> returning 404.** There is no `sitemap.xml` at the domain and never has been
> in this repository, so Search Console will be reporting that submission as
> "Couldn't fetch". This is not a conflict to reconcile — it is a sitemap that
> was never actually served. Deploying this branch creates it for the first
> time; re-submit afterwards and it will succeed.

## Not verifiable from the repository

- Real search volume, difficulty and competition for all 74 keywords. The
  spreadsheet's `Monthly searches` column is empty for every row and its
  `Priority` column is, by its own first line, "a suggested starting order".
- Whether the business has a Google Business Profile, and what it says.
- Business hours, and whether the Akoka address is a walk-in office.
- Whether Ibadan is a staffed location or a service area.
- Any performance measurement: no deployment URL was available to test against.
