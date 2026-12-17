# Keyword map

Every one of the 74 populated keyword rows (rows 4–77) in
`NudgeMedia SEO keyword list.xlsx` is accounted for below: assigned, deferred
or reassigned, each with a reason.

## Validation status — read this first

**No keyword below has verified search demand.** The spreadsheet's
`Monthly searches` column is empty for all 74 rows, and its own header note
says the priorities are "a suggested starting order". No keyword research tool
(Keyword Planner, Search Console, Trends, Ahrefs, Semrush) was reachable from
this environment, so nothing has been checked against real data.

Every priority below is therefore **provisional**, derived from business
relevance and search intent only. Treat it as a starting hypothesis, not a
finding. `SEO-MONITORING.md` sets out how to replace it with real numbers —
and since the site is reportedly already indexed, Search Console should have
real query data within weeks, which beats any third-party estimate.

| Marker | Meaning |
|---|---|
| **Live** | Targeted by the homepage as it now stands |
| **Partial** | Present on the homepage, but weakly — needs the dedicated page to compete |
| **Deferred** | Needs a page or content that does not exist yet |
| **GBP** | Belongs to the Google Business Profile, not to a web page |

## Current architecture

One indexable URL: `/`. It carries the roles of Home, About, Services,
Portfolio and Contact through in-page sections. All assignments below reflect
that, not the spreadsheet's proposed twelve pages.

| Section | Anchor | Role |
|---|---|---|
| Hero | `#top` | Brand, primary keyword, location |
| Clients | `#clients` | Trust signals, client names |
| Projects | `#work` | Portfolio evidence per service |
| Services | `#services` | Service keywords |
| Process | `#process` | Informational intent |
| About | `#about` | Founder entity, brand keywords |
| Contact | `#contact` | Local signals, conversion |

---

## Page: `/` — homepage

| | |
|---|---|
| Purpose | Establish Nudge Media as a creative agency in Lagos and Ibadan, show evidence, take enquiries |
| Primary keyword | creative agency in Lagos |
| Target locations | Lagos, Ibadan, Nigeria |
| Search intent | Commercial investigation |
| Title | `Creative Agency in Lagos & Ibadan \| Nudge Media` (46 chars) |
| H1 | `Stories that nudge. Brands people remember.` — existing brand copy, **kept** |
| Conversion | WhatsApp message, email, or the on-page brief form |

The primary keyword sits in the title, the kicker above the H1
("Creative studio in Lagos and Ibadan") and the hero sub-paragraph, rather than
in the H1 itself. The H1 is approved brand copy and was not replaced. The
spreadsheet's alternative H1 is put forward for approval in
`SEO-CONTENT-PLAN.md`.

### Brand keywords — all Live

| Row | Keyword | Priority | Where it lands |
|---|---|---|---|
| 4 | nudgemedia | High | Title, JSON-LD `alternateName`, domain |
| 5 | nudge media | High | Title, H1 area, logo, footer, JSON-LD `name` |
| 6 | nudge media lagos | High | Title, address block, JSON-LD `address` |
| 7 | nudgemediang | Medium | Instagram handle, email, JSON-LD `alternateName` + `sameAs` |
| 8 | nudge media agency | Medium | Title, JSON-LD `@type: ProfessionalService` |
| 10 | nudge media contact | Medium | `#contact`, JSON-LD `contactPoint` |

### Agency and location keywords

| Row | Keyword | Priority | Status | Note |
|---|---|---|---|---|
| 11 | creative agency in Lagos | High | **Live** | Primary. Title + kicker + hero sub |
| 12 | creative agency in Nigeria | High | **Live** | Hero sub, footer, JSON-LD `areaServed` |
| 13 | media agency in Lagos | High | **Partial** | "Media" is in the brand name; no body phrase uses it yet |
| 14 | digital marketing agency in Lagos | High | **Partial** | The studio does content and social, not paid media. Overclaiming here would misdescribe the business — see note below |
| 15 | digital marketing agency in Ibadan | Medium | **Partial** | Ibadan is named in the kicker and footer |
| 16 | advertising agency in Lagos | Medium | **Partial** | Billboard/OOH service supports it; no body phrase yet |
| 18 | marketing agency for small business Nigeria | Medium | **Deferred** | Needs the FAQ section |

> **"Digital marketing agency" (rows 14, 15).** The site sells production and
> social media management, not media buying, paid search or performance
> marketing. Ranking for this term would bring enquiries the studio may not
> want and cannot fulfil. Confirm whether paid media is offered before leaning
> on it. If it is not, deprioritise both rows — this is a correction to the
> spreadsheet, not an oversight.

### Keywords that do not belong on a page

| Row | Keyword | Status | Why |
|---|---|---|---|
| 9 | nudge media reviews | **GBP** | Review content must be genuine and lives on the Google Business Profile. Inventing testimonials is out of the question |
| 17 | creative agency near me | **GBP** | "Near me" is resolved by Google from the user's location against the Business Profile. Writing "near me" into copy does nothing |
| 19 | creative agency Yaba / Akoka | **GBP** + Live | Akoka is the real office address and is on the page. Yaba is the adjacent district — do not claim a Yaba address |

### AI-style questions pointed at Home/About

| Row | Keyword | Priority | Status |
|---|---|---|---|
| 72 | best creative agencies in Lagos | High | **Deferred** — needs FAQ. Never self-describe as "the best"; answer the selection criteria instead |
| 77 | recommend a creative agency in Ibadan | Medium | **Deferred** — needs FAQ + GBP |

---

## Deferred pages

Each needs real content before it can exist. Full briefs are in
`SEO-CONTENT-PLAN.md`.

### `/social-media-management` — 13 keywords

Rows 20–29 and 73, 75, 76. Primary: **social media management company in
Lagos** (row 20, High).

Secondary: social media management agency Nigeria (21), social media manager
for small business Nigeria (22), content creation agency Lagos (23), Instagram
management agency Nigeria (24), TikTok content creation agency Nigeria (25),
social media management Ibadan (26).

Niche, better as case studies or posts than as page copy: social media
management for restaurants and food brands (27), church social media
management (28), social media content calendar service (29).

AI-style, belongs in an FAQ: affordable social media agency in Nigeria (73),
who can manage my business Instagram in Lagos (75), agency for video and social
media content for food brands in Nigeria (76).

Evidence already on the site: De-Bites, Stavigo, ADCAP, EduAid, Build Your
Dream social sets; the Seventh-day Adventist Church work covers row 28; De-Bites
and Grublane cover rows 27 and 76.

### `/video-production` — 10 keywords

Rows 30–39. Primary: **video production company in Lagos** (row 30, High).

Secondary: video production company Nigeria (31), corporate video production
Lagos (32), TV commercial production Lagos (33), product video production
Nigeria (34), explainer video production Nigeria (35), event videographer Lagos
(36), event videographer Ibadan (37), video editing services Nigeria (38), reels
and short-form video production Lagos (39).

Evidence: Obaya brand film, Grublane restaurant promo, Tare Premier edit,
behind-the-scenes short. Rows 33 and 35 have no matching work on the site —
do not imply capability without an example.

### `/photography` — 8 keywords

Rows 40–47. Primary: **product photography Lagos** (row 40, High).

Secondary: commercial photographer Lagos (41), food photography Lagos (42),
corporate headshots Lagos (43), event photographer Lagos (44), photographer in
Ibadan (45), Airbnb photography Lagos (46), Airbnb photography Ibadan (47).

Rows 46 and 47 are a distinct service with a distinct buyer. Confirm the studio
actually shoots short-let property before targeting them.

### `/branding` — 9 keywords

Rows 48–55 and 74. Primary: **branding agency in Lagos** (row 48, High).

Secondary: brand identity design Nigeria (49), logo design Lagos (50), brand
strategy agency Nigeria (51), rebranding agency Nigeria (52), graphic designer
in Lagos (53), graphic design services Ibadan (54), brand guidelines design
(55). FAQ: top branding agencies in Nigeria for startups (74).

Strongest evidence on the whole site: the Obaya Foundation brand book and the
Build Your Dream identity. Row 52 is covered by the Hyperscalers rebrand.

### `/billboard-ooh-design` — 4 keywords

Rows 56–59. Primary: **billboard design agency Lagos** (row 56, Medium).
Plus OOH advertising agency Lagos (57), billboard advertising in Lagos (58),
outdoor advertising agency Nigeria (59).

> **Correction to the spreadsheet.** Rows 57, 58 and 59 read as *buying* media
> space. The service listed on the site is "Billboards, banners, flyers,
> calendars and exhibition kits, ready for print" — that is design, not media
> buying. Target the design intent and say so explicitly, or confirm that
> placement is brokered too.

### `/brand-activation` — 4 keywords

Rows 60–63. Primary: **brand activation agency Lagos** (row 60, High).
Plus experiential marketing agency Lagos (61), event branding Lagos (62),
product launch event agency Lagos (63).

Thinnest evidence of any service: one line of copy and no activation case
study. Row 60's High priority is not currently supportable. **Lower it** until
there is a project to show.

### `/it-support` — 2 keywords

Rows 64, 65. IT support services Lagos (64), IT support for small businesses
Lagos (65). Both Low, correctly.

> This sits oddly beside seven creative services and will dilute the agency
> positioning. Recommendation: keep it as a line in `#services` for existing
> clients and do **not** build a page or chase these keywords.

### `/pricing` — 3 keywords

Rows 66, 68, 70: social media management price in Nigeria (66, High), video
production cost in Lagos (68), logo design price in Nigeria (70).

High commercial intent and the clearest conversion keywords in the whole
spreadsheet. **Blocked:** no approved pricing exists. The enquiry form's budget
bands (under ₦200k, ₦200k–₦500k, ₦500k–₦1.5m, above ₦1.5m) are what a client
expects to spend, not what the studio charges, and must not be republished as
prices.

### `/blog` — 3 keywords

Rows 67, 69, 71: how much does social media management cost in Nigeria (67,
High), how much does a corporate video cost in Nigeria (69), how much does a
billboard cost in Lagos (71).

> **Correction to the spreadsheet.** It assigns row 67 to `/blog` as the blog
> index's main keyword. A question like that belongs to a single article, not
> to an index page. The index should target the brand plus a topic
> ("Marketing and brand advice for Nigerian businesses").

## Cannibalisation

| Risk | Resolution |
|---|---|
| Rows 66 and 67 are the same question, split across `/pricing` and `/blog` | `/pricing` takes the commercial answer; the article targets the question phrasing and links to `/pricing`. Different intent, no conflict |
| Rows 23 ("content creation agency Lagos") and 31 ("video production company Nigeria") both read on video | Row 23 → social page (volume of posts); row 31 → video page (production craft) |
| Rows 50 ("logo design Lagos") and 48 ("branding agency in Lagos") | One page. Logo is a deliverable within branding, not a separate page — splitting them would create two thin pages competing for one intent |
| Everything currently lands on `/` | Not cannibalisation today, since there is only one page. It becomes the main risk the moment service pages ship: each new page must take its keywords *off* the homepage's target list |

## Summary

| Status | Keywords |
|---|---|
| Live on `/` | 12 |
| Partial on `/` | 5 |
| Deferred to a service page | 44 |
| Deferred to FAQ or blog | 10 |
| Google Business Profile, not a page | 3 |
| **Total** | **74** |
