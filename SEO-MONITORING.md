# SEO monitoring

How to measure whether any of this worked. Nothing in this file has been
configured — all of it needs account access that this repository does not have.

## Status

Production origin: **`https://www.nudgemediang.com`** (the apex redirects to
www, so www is the canonical variant and the one to verify and submit).

The site is already indexed in Google, and a sitemap was submitted to Search
Console and Bing. One correction to that, checked on 17 December 2026:

> **`https://www.nudgemediang.com/sitemap.xml` returns 404, and so does
> `/robots.txt`.** Neither file has ever existed in this repository. Whatever
> was submitted is being reported by Search Console as unfetchable. This branch
> creates both for the first time — after deploying, re-submit and the
> submission will actually succeed.

Two things to set right in Search Console:

1. **Property variant.** Prefer a **Domain property** (`nudgemediang.com`),
   which covers the apex, www and both schemes in one place. If only a
   URL-prefix property exists, make sure it is `https://www.nudgemediang.com/`
   — the www one — because that is what the canonical tag now points at.
2. **Re-submit `sitemap.xml`** after this branch is deployed, and confirm it
   reports Success rather than "Couldn't fetch".

## Google Search Console

Already set up. Worth doing now:

- Confirm the property type, as above.
- Re-submit `sitemap.xml` after deploying, and check it reports "Success" with
  the expected URL count.
- Run URL Inspection → **Test live URL** on the homepage and read the rendered
  HTML. Confirm the services, the client names and the project list all appear.
  They are now static, so they should — this is the check that proves the
  biggest change in this work actually landed.
- Set a baseline: export impressions, clicks, CTR and average position for the
  28 days before deployment, so there is something to compare against.
- Watch Core Web Vitals and the Mobile Usability report for new issues.

Search Console data is the only free source of real query data for this site,
and it is the right way to replace the spreadsheet's empty
`Monthly searches` column. After about a month, export the Queries report and
fill that column in with measured impressions.

## Bing Webmaster Tools

Already set up. It will import from Search Console if that is easier. Its
Keyword Research tool gives free volume estimates — useful for validating the
74 keywords, with the caveat that Bing's volumes are not Google's.

## Google Business Profile

The single highest-leverage item left, and none of it is a code change. For
"creative agency in Lagos", "creative agency near me" and map results, the
profile matters more than the website.

Needs account access. Checklist:

| Item | Value to use | Confirm first |
|---|---|---|
| Business name | Nudge Media | Exactly as on the site — no keyword stuffing in the name |
| Primary category | Try "Advertising agency" or "Video production service" | Which one matches most enquiries |
| Secondary categories | Photographer, Graphic designer, Marketing agency | Only ones genuinely offered |
| Address | 22 Community Road, Akoka, Lagos | Whether it is a walk-in office or should be hidden with a service area |
| Service areas | Lagos, Ibadan | Whether Ibadan is staffed or travel-to |
| Phone | +234 810 104 0789 | Must match the site exactly |
| Website | `https://www.nudgemediang.com` | Use the www form, matching the canonical |
| Hours | — | **Unknown. Needed.** |
| Services | The eight from `#services` | Use the same wording as the site |
| Photos | Portfolio work, the team, behind the scenes | Post regularly; profiles with fresh photos perform better |
| Reviews | Ask past clients | Never buy or write reviews. Reply to all of them |

Name, address and phone must be **byte-identical** across the site, the
profile and every directory listing. Inconsistency is the most common local
SEO problem there is.

> Nothing has been changed on any external profile, and no external account was
> accessed.

## Analytics

**No analytics is currently installed** — `index.html` contains no tracking of
any kind. Check whether Vercel Analytics is enabled in the project settings
before adding anything, so you do not end up with two.

If GA4 is wanted, these are the events worth having. The enquiry form does not
submit to a server — it composes a brief and hands off to WhatsApp or email —
so the meaningful conversion is the hand-off click.

| Event | Trigger | Type |
|---|---|---|
| `generate_lead` | Click on "Send on WhatsApp" or "Send by email" after the brief is built | **Conversion** |
| `brief_started` | First interaction with the form | Interaction |
| `brief_prepared` | "Prepare my brief" succeeds validation | Interaction |
| `whatsapp_click` | Any `wa.me` link | Interaction |
| `email_click` | Any `mailto:` link | Interaction |
| `phone_click` | Any `tel:` link | Interaction |
| `project_view` | Lightbox opens | Engagement |

Mark only `generate_lead` as a conversion. Counting every interaction as a
conversion makes the number meaningless.

Do not put names, emails, phone numbers or brief text into event parameters —
that is personal data and it does not belong in analytics. Send the service
category at most.

Nigeria has the NDPR, so if GA4 is added, add a consent banner that defaults to
**off** for non-essential cookies and only fires analytics after consent.

Do not invent a measurement ID or a verification token. Both must come from the
real accounts.

## What to track

### Leading indicators — move within weeks

| Metric | Source | Watch for |
|---|---|---|
| Pages indexed | Search Console | 1 now; rises as service pages ship |
| Impressions | Search Console | Should move first, before clicks |
| Average position | Search Console | Per query, not site-wide |
| Rich result eligibility | Search Console → Enhancements | Whether the Organization markup is recognised |
| Core Web Vitals | Search Console (field data) | LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile |

### Lagging indicators — move over months

| Metric | Source |
|---|---|
| Organic clicks and CTR | Search Console |
| Branded vs non-branded split | Search Console, filtering queries containing "nudge" |
| Service-specific traffic | Search Console, by page once service pages exist |
| Local pack impressions, calls, direction requests | Business Profile Insights |
| Organic enquiries | GA4 `generate_lead`, or simply asking clients how they found you |

The branded/non-branded split is the honest measure of whether this work
succeeded. Branded search rises with word of mouth; **non-branded growth is
what SEO actually bought.**

## Realistic expectations

- Technical changes are usually reflected within days to a few weeks of
  recrawl. Since the site is already indexed, that should be fast.
- Content and ranking changes take **three to six months** to show, longer in a
  competitive market like Lagos creative agencies.
- Nobody can guarantee rankings, traffic, or that an AI assistant will cite the
  site. Anyone who does is selling something.
- The largest remaining gains are not technical. They are the service pages,
  the FAQ and the Business Profile.

## Routine

| When | Do |
|---|---|
| After every deploy | `SEO_REQUIRE_ORIGIN=1 node scripts/check-seo.mjs` |
| Weekly | Skim Search Console for coverage and manual-action alerts |
| Monthly | Review queries, positions and the branded/non-branded split; update the keyword sheet's volume column with measured data; post to the Business Profile |
| Quarterly | Re-run the audit; check for broken links; review whether deferred keywords are now supportable; request reviews |
| On any content change | Re-run the checker; update the keyword map if targeting changed |
