# Content plan

What to write, in what order, and what has to be confirmed before each piece
can be published. Nothing here has been written into the site — this document
is the queue.

## Copy changes already made to the live page

Two, both additive, both recorded here so neither is a silent replacement.
Revert either by restoring the "before" text.

### 1. Hero sub-paragraph

**Before**

> Films, photography, social content and brand identities for businesses that
> want to be felt, not just seen.

**After**

> Nudge Media is a creative agency in Lagos and Ibadan making films,
> photography, social content and brand identities for businesses that want to
> be felt, not just seen.

**Why.** The original sentence names no entity and no place. The homepage's
primary keyword and both locations now appear in the first paragraph of body
copy without removing a single word of the approved sentence.

### 2. Hero image alt text

**Before** — `Couple in traditional Yoruba attire photographed in black and white`
**After** — the same, plus `by Nudge Media`.

**Why.** Attribution on the portfolio image. No keyword stuffing.

Everything else on the page is untouched: the H1, all section headings, the
eight service descriptions, the process steps, the About copy and the contact
block are exactly as they were.

## Proposed copy change — needs approval

### Homepage H1

**Current (kept)** — "Stories that nudge. Brands people remember."
**Spreadsheet proposes** — "Creative agency in Lagos for brands that want to be seen"

**Recommendation: keep the current H1.** It is distinctive, it is the brand
line, it appears on the social card, and a first-person visitor reads it as
confident rather than generic. The proposed line reads like a directory entry
and the keyword is already in the title, the kicker and the opening paragraph —
the three places that matter nearly as much. H1 keyword presence is a weak
signal next to the cost of flattening the brand's voice.

Overrule this if the business would rather be plainly legible to a cold
visitor than distinctive. It is a positioning decision, not a technical one.

---

## Priority 1 — FAQ section on the homepage

The cheapest substantial win available, and the only item here that needs no
new page. It feeds question-shaped search and AI assistants directly, and it
unblocks 10 deferred keywords.

Design note: the existing `.st` process cards or `.sv` service cards can carry
it unchanged, so no new design work is needed. It would sit between `#process`
and `#about`.

Once the questions and answers are approved **and visible on the page**, add
`FAQPage` structured data. Not before — schema must describe content that is
actually there.

| Question | Keyword rows | Needs confirming |
|---|---|---|
| What does a creative agency actually do? | 18 | Nothing |
| Which areas do you work in? | 15, 19, 26, 37, 45, 54 | Whether Ibadan is staffed or a travel-to area |
| How do I choose a branding agency in Nigeria? | 74 | Nothing — answer with selection criteria, not self-praise |
| Who can manage my business Instagram in Lagos? | 75, 73 | Nothing |
| Do you work with restaurants and food brands? | 27, 76 | Nothing — De-Bites and Grublane are already on the page |
| Do you work with churches and non-profits? | 28 | Nothing — SDA Church and Obaya Foundation are on the page |
| What does a project cost? | 66, 68, 70 | **Approved pricing or approved pricing factors** |
| How long does a project take? | — | Real typical timelines |
| What do I get at the end? | 29, 55 | Deliverable lists per service |

Write them as a customer would ask them. Do not pad the list to look thorough —
nine honest answers beat thirty generated ones, and mass-generated FAQ pages
are a known negative signal.

## Priority 2 — service pages

Build in this order. Order is by evidence already on the site multiplied by
commercial intent, which is not the spreadsheet's order.

| # | Page | Keywords | Evidence on site today | Gap |
|---|---|---|---|---|
| 1 | `/branding` | 9 | Obaya brand book (14 pages), Build Your Dream identity, Hyperscalers rebrand, Country Fish | Strongest. Could ship first |
| 2 | `/video-production` | 10 | Obaya film, Grublane promo, Tare Premier, BTS | Strong. No TVC or explainer example |
| 3 | `/social-media-management` | 13 | De-Bites, Stavigo, ADCAP, EduAid, BYD sets | Most keywords. Needs a retainer description and real reporting detail |
| 4 | `/photography` | 8 | Hero portrait, event photos, food work | Needs product and headshot examples called out as such |
| 5 | `/billboard-ooh-design` | 4 | CMB calendar, print work | Needs an actual billboard. Clarify design vs. placement |
| 6 | `/brand-activation` | 4 | None | Needs a case study before the page is honest |
| 7 | `/pricing` | 3 | None | Blocked on approved pricing |
| — | `/it-support` | 2 | None | Recommended **not** to build. See the keyword map |

### What each service page needs

Not a template to fill identically — several of these do not apply to every
service, and forcing them would produce the repetition the brief warns against.

- What the service is, in the client's words
- What Nudge Media specifically does and does not do
- Who it is for
- Deliverables, concretely — file formats, counts, revisions
- Two or three real projects with real outcomes
- Which locations it is offered in
- Three to five questions real clients ask
- One clear enquiry action

**Do not invent** deliverables, turnaround times, team size, client results,
or capabilities with no example behind them.

### Before any service page ships

Dedicated pages change the architecture, so three things must happen together:

1. Each page's keywords come **off** the homepage's target list — otherwise
   the homepage and the new page compete for the same query.
2. `#services` cards link to their pages; each page links back and across to
   related services.
3. `scripts/set-origin.mjs` gains the new routes in its `PAGES` array, so the
   sitemap and canonicals stay in step. Then re-run it and the checker.

## Priority 3 — case studies

The site has the raw material for real case studies and currently presents it
as a gallery. Case studies serve AI-assisted search particularly well, because
they state a problem, an action and an outcome in plain prose.

| Case study | Serves | Needs |
|---|---|---|
| Obaya Foundation: identity, brand book and film | 48, 49, 55, 30 | The brief, and what changed for them |
| Build Your Dream: identity and launch campaign | 48, 50, 20, 23 | Campaign results if any are measurable |
| Grublane: restaurant promo | 27, 76, 32 | What it was for, how it performed |
| De-Bites: social media | 27, 73, 76 | Duration, cadence, outcome |
| Hyperscalers: rebrand | 52 | Scope and before/after |

Use real outcomes or none. "Engagement grew" without a number is filler; an
honest "they launched with a complete identity in six weeks" is not.

## Priority 4 — blog

Only once at least two service pages exist, so articles have something
commercial to link to.

| Article | Primary keyword | Row | Links to | Blocked on |
|---|---|---|---|---|
| How much does social media management cost in Nigeria? | how much does social media management cost in Nigeria | 67 | `/pricing`, `/social-media-management` | Approved pricing factors |
| How much does a billboard cost in Lagos? | how much does a billboard cost in Lagos | 71 | `/billboard-ooh-design` | Real placement cost ranges, or framing as factors |
| How much does a corporate video cost in Nigeria? | how much does a corporate video cost in Nigeria | 69 | `/video-production`, `/pricing` | Approved pricing factors |
| Choosing a creative agency for a Nigerian business | best creative agencies in Lagos | 72 | `/`, service pages | Nothing. **Write this one first** — it needs no approvals |
| Social media for restaurants and food brands in Nigeria | social media management for restaurants and food brands | 27 | `/social-media-management` | De-Bites/Grublane permission to cite |
| Airbnb and short-let photography in Lagos | Airbnb photography Lagos | 46 | `/photography` | Confirm the studio offers it |

All three pricing articles are blocked on the same decision. If publishing
actual figures is not acceptable, publish the **factors** that move a price —
shoot days, crew size, locations, deliverable count, usage rights. That
answers the searcher's real question and is fully honest.

Each article needs `BlogPosting` structured data with a real `datePublished`
and a named author.

## Internal linking

Today the page is self-contained: the nav covers five of seven sections, the
fan links into `#work`, and services and projects link to `#contact`.

Two gaps worth closing now, both tiny:

- `#process` and `#contact` are not in the main nav pill. `#contact` has its
  own button, so that is deliberate; `#process` is simply unreachable from the
  nav.
- The eight service cards are not clickable. When service pages exist they must
  become links; until then they are correctly inert.

When pages exist, the shape should be: homepage → every service page; each
service page → two or three related services and its own case studies; every
case study → its service page; every blog article → one commercial page.
Breadcrumbs become worth adding at that point — with `BreadcrumbList` schema —
and not before, since a one-level site has nothing to show in them.

## Things deliberately not done

| | Why |
|---|---|
| City pages (`/creative-agency-lagos`, `/creative-agency-ibadan`) | Duplicate-content doorway pages. The brief rules them out and so does Google |
| "Near me" phrasing in copy | Resolved by Google from the user's location via the Business Profile. Writing it reads as spam |
| Testimonials section | No real testimonials available. Fabricating them is out of the question |
| An `llms.txt` file | Experimental, with no evidence any major AI system reads it. Clean HTML and accurate structured data do the same job and are standards-backed |
| Claiming "best agency in Lagos" | Unsupportable, and it reads as noise to both readers and ranking systems |
