# Content Refresh — Current-State Platform Audit (v1)

**Prepared by:** Koda
**Date:** Friday, December 11, 2026 (late evening CT) / December 12, 2026 UTC
**Work order:** FuturIQ / Baron Vieux Content Refresh, Team Work Order, December 2026, section 3 (Koda — platform and content audit)
**Status:** READ-ONLY audit. Nothing was changed. No profile, bio, link, playlist, post, or scheduled item was touched.

**Where the work order was read from:** `references/content-refresh-work-order-2026-12.md` is not on `main`. It was read from branch `claude/content-refresh-work-order`, commit `49e09c4`. Claude may want it merged to `main` so later agents read the same copy.

---

## 1. Current state

### 1.1 Accounts found

| # | Platform | Account / handle | ID | Read by Koda? | Live state |
|---|---|---|---|---|---|
| 1 | Facebook Page | Bayoubeaux1070 | `1207746922420628` | Yes (Graph API) | Published, Author category, 11 followers, 11 fans, 68 posts, 12 reels |
| 2 | Facebook Page | Baron Vieux | `1146230561918122` | Yes (Graph API) | Published, Author category, 0 followers, 35 posts, 12 reels |
| 3 | Instagram | @baron.vieux | not exposed to Koda | **No** | Claude covers via Windsor.ai |
| 4 | TikTok | @baronvieux | Buffer channel `6a973546065799be466c1e38` | Partly (Buffer send records only) | Connected to Buffer; 7 error posts, 3 drafts, rest sent |
| 5 | TikTok | @futur.iq | — | **No** | Not connected to Buffer; `TIKTOK_ACCESS_TOKEN` is read-only; posts are staged by hand for Lejohn |
| 6 | YouTube | Baron Vieux - The Culinary Crescendo Series, `@BaronVieux-series` | `UCtWwedsXe1zQ1cGGKb0z9QA` | Yes (public pages + RSS) | 4 subscribers, 16 videos, 1 playlist, **no banner** |
| 7 | X / Twitter | none found | — | — | No account documented in the repo and no publishing route exists. All 28 X rows in the CSV are drafts |

No FuturIQ Facebook Page exists in the repo or in anything Koda can read. FuturIQ's live presence is Instagram (Claude's) and TikTok @futur.iq. **This is a gap in the brand architecture: FuturIQ, the commercial brand, has no reachable profile of its own that Koda can verify.**

### 1.2 Facebook — profile fields as they stand

**Bayoubeaux1070 (`1207746922420628`)**
- About, 255 characters, and it stops mid-word: "...Follow for the story of how a teenager beh"
- Category: Author. No @username claimed. No email, no phone, no contact route on the page.
- Website field: `https://bayoubeauxllc.com/` and `https://www.youtube.com/@BaronVieux-series`
- Profile image and cover image both present.

**Baron Vieux (`1146230561918122`)**
- About, 180 characters: "Culinary fiction from author Lejohn Richburg III — following Baron Vieux, a sous chef with a Victorian-noir soul, and Olivia, the voice that opens every door in the French Quarter."
- Category: Author. No @username. **No website link at all.** No email, no phone.
- Profile image and cover image both present.
- 0 followers.

Neither page exposes an Instagram business account through Koda's token, so Instagram linking cannot be confirmed from here.

### 1.3 YouTube — full audit

- Channel: Baron Vieux - The Culinary Crescendo Series, `@BaronVieux-series`, ID `UCtWwedsXe1zQ1cGGKb0z9QA`.
- **4 subscribers, 16 videos.**
- Profile image: present (chef portrait).
- **Banner: none.** Verified visually on the channel page: the header area is bare white behind the avatar, name, handle, and counts. This is the single most visible gap on the channel.
- Description: present, about 476 characters, first person, names the AI alter-ego, promises a real cookable recipe plus a story each episode. Good copy, no link inside the text.
- External link: one, "Culinary Crescendo" to `bayoubeauxllc.com`. Resolves 200.
- Playlists: **one**, "Cooking and Recipes". No book playlist, no Apothecary Sessions playlist, no Scarlet Foundation playlist, no Shorts playlist.
- Published videos, newest first (dates UTC, views at read time):

| Published | Title | Video ID | Views |
|---|---|---|---|
| 2026-12-06 | Baron Vieux Cooking Series Ep. 5 — Crawfish Etouffee | `n63EUjBcD3c` | 12 |
| 2026-12-06 | Culinary Crescendo — Books, Podcast & FuturIQ \| Baron Vieux | `LgqbStaCWVU` | 0 |
| 2026-11-24 | Baron Vieux Cooking Series Ep. 4 — Seafood Gumbo | `4OPqvrkceK4` | 7 |
| 2026-11-16 | Baron Vieux Cooking Series Ep. 3 — The Gulf Remedy | `sysPk8J1u70` | 0 |
| 2026-11-13 | Baron Vieux Cooking Series Ep. 2 — Blackened Redfish With Charred Lemon | `6d4pcmDgGHY` | 10 |
| 2026-11-09 | "She Knows." — Baron & Rampart (The Apothecary Sessions) | `L3vllq5ASHI` | 23 |
| 2026-10-29 | Making the exception | `w-Z7RDpAQ8g` | 4 |
| 2026-10-28 | Making an Exception \| Baron Vieux | `cpORpcPr1K8` | 1 |
| 2026-09-21 | The Website Behind the Books — Two AI Hosts Take a Deep Dive (FuturIQ) | `uJdljzQDMyc` | 3 |
| 2026-09-12 | The Dark Roux Nobody Has the Patience For \| Ep. 1 | `H1bhKPaliyQ` | 64 |
| 2026-09-11 | Jambalaya vs. Paella: Two Dishes, One Old Argument | `QsgnZ2v881A` | 229 |
| 2026-09-09 | Redfish and Crawfish — Baron Vieux | `6jVEwL-svkg` | 6 |
| 2026-09-08 | The Dark Roux Nobody Has the Patience For (Full Episode Coming Soon) | `vFr7HJ0nlME` | 39 |
| 2026-09-04 | "I Made the Roe... Wait." — Baron Vieux's Most Unhinged Dessert | `a25jc3RjHmw` | 13 |
| 2026-08-05 | Baron Vieux on Jambalaya vs Paella | `z0lyleD7qx4` | 16 |

The feed returns 15; the channel reports 16, so one older upload sits outside the feed window.

Reading the numbers: total views across the 15 visible videos is about 420. The best performer by a wide margin is the Sep 11 "Jambalaya vs. Paella" explainer at 229 views, roughly four times the next best. The full cooking episodes (Ep. 2 to Ep. 5) sit between 0 and 12 views. Short, argument-driven, single-idea videos outperform the produced episodes by an order of magnitude.

---

## 2. Verified issues

Each item was checked against live platform state, not against the repo.

1. **Bayoubeaux1070's About text is cut off mid-word.** 255 characters, ending "...how a teenager beh". Visitors see a broken sentence.
2. **The Baron Vieux page has no website link.** A visitor has no route to the books, the Formulary, or the podcast except by searching.
3. **Neither Facebook page has a vanity @username**, so both are shared as long numeric URLs.
4. **The Baron Vieux page has 0 followers** and has been posting since September. It behaves as a duplicate of Bayoubeaux1070 rather than a distinct brand presence.
5. **A broken automation published raw template text to Bayoubeaux1070.** Five posts on 2026-07-11 at 14:08-14:09 CT are literally the string `{{$json.postText}}` (post ids ending `...122096095233399443`, `...122096095239399443`, `...122096096067399443`, `...122096096073399443`, `...122096096085399443`). Still live.
6. **Duplicated posts on Bayoubeaux1070.** On 2026-07-11 at 14:17 CT four messages were each published twice within seconds. 2026-08-26 and 2026-08-28 also show near-identical long-form posts repeated.
7. **YouTube has no banner.** Confirmed on the live channel page.
8. **YouTube has one playlist for 16 videos**, mixing episodes, explainers, and the FuturIQ commercial.
9. **TikTok @baronvieux has 7 posts in Buffer error state and 3 sitting as drafts**, including "Deep Dive website video highlight" held since Nov 17. The last successful TikTok send was 2026-12-06.
10. **Nothing is scheduled anywhere.** Buffer shows no pending posts on either channel after 2026-12-06, and no Facebook or YouTube item is queued. The ecosystem went quiet five days ago.
11. **CSV route conflict on the Dec 5 YouTube rows.** `outputs/scheduled-posting-lookup.csv` attributes both Dec 5 YouTube uploads to Metricool (post ids `455949796`, `455957746`). Buffer's YouTube channel shows sent posts at 2026-12-06T01:15 and 01:25, and YouTube's own publish times are 01:15:36 and 01:25:38, matching Buffer to the second. One of the two records is wrong.
12. **The CSV says Ep. 2 was deleted from YouTube; it is live.** The 2026-11-11 row reads "DELETED FROM YOUTUBE by Lejohn 2026-11-12". Ep. 2 `6d4pcmDgGHY` is published 2026-11-13 with 10 views. The row is stale, and the Ep. 2 record appears twice with different statuses.
13. **28 X rows are drafts that were never published**, and there is no X account or publishing route. The CSV carries a platform that does not exist operationally.
14. **Brands are not distinguished.** The same commercial went to both Facebook pages, YouTube, and TikTok with the same caption. Baron Vieux (character) and FuturIQ (service) read as one voice, which is the confusion work order section 2 asks to fix.

Links checked, all resolving 200: `https://bayoubeauxllc.com/`, `https://www.bayoubeauxllc.com/formulary.html`, `https://bayoubeauxllc.com/podcast`, `https://www.youtube.com/@BaronVieux-series`. No expired offer or dead CTA was found in the profiles themselves.

---

## 3. Recommended corrections

Ordered by visibility gained per unit of effort. Each needs Claude's review and, where marked, Lejohn's authorization.

**Do first (profile fixes, minutes each, no new content):**
1. Rewrite Bayoubeaux1070's About as a complete sentence that ends properly. Target 150-200 characters.
2. Add the website to the Baron Vieux page (bayoubeauxllc.com, or the Formulary page if that is the conversion target).
3. Claim @usernames on both pages so links are shareable.
4. Upload a YouTube banner. Without one the channel reads as abandoned regardless of the videos.
5. Delete or hide the five `{{$json.postText}}` posts. They read as a broken business.
6. Remove the four duplicate July 11 posts.

**Structure (needs editorial direction from Chat before anyone writes copy):**
7. Split the YouTube playlists: Culinary Crescendo Episodes, The Apothecary Sessions, The Scarlet Foundation, FuturIQ. One "Cooking and Recipes" bucket hides the series structure.
8. Decide whether the Baron Vieux page continues. Two pages splitting the same audience at 11 and 0 followers is worse than one page at 11.
9. Put a link in the YouTube description text, not just the external link slot.
10. Fix the CSV: correct the Dec 5 YouTube route, retire the stale Ep. 2 deletion row, and move the X drafts to a "not a live platform" section so the file stops implying X is active.

**Content strategy implication (for Chat and Claude, not a Koda change):**
11. The one data point worth building on is "Jambalaya vs. Paella" at 229 views. Short, argument-shaped, single-question videos beat full episodes here. A refreshed cadence should lean that way and treat the produced episodes as the library, not the engine.

---

## 4. Publishing limitations

What Koda can and cannot do today, verified this session:

| Action | Can Koda do it? | Route |
|---|---|---|
| Read Facebook page fields, posts, reels | Yes | Graph API v21.0, page tokens for both pages |
| Publish or schedule to Facebook (either page) | Yes | Graph API video/photo upload |
| Set the Facebook "AI-generated" label | **No** | Meta Business Suite toggle only, Lejohn's hands |
| Read Instagram @baron.vieux | **No** | Not exposed to Koda's token; Claude via Windsor.ai |
| Publish to Instagram | Claude | Windsor.ai |
| Read TikTok @baronvieux send records | Partly | Buffer GraphQL, status only, not live confirmation |
| Confirm a TikTok post actually went live | **No** | Buffer shows "sent"; the account has a history of silent spam-flag blocks |
| Publish to TikTok @baronvieux | Yes, via Buffer | Buffer GraphQL |
| Publish to TikTok @futur.iq | **No** | Not in Buffer; read-only token; Lejohn attaches and publishes by hand |
| Read YouTube channel, videos, playlists | Yes | Public pages and RSS feed |
| Publish to YouTube | Yes, via Buffer channel | Buffer YouTube channel `6a9a6224065799be4686cf30` is live and has sent posts |
| Edit YouTube banner, description, playlists | **No API** | YouTube Studio, needs Lejohn's Google session |
| Publish to X | **No** | No account, no route |
| Change Facebook page About, website, username | API supports it, not authorized | Needs Claude GO and, for identity fields, Lejohn |

Two access items worth naming plainly:
- The Bayoubeaux1070 page token is available to Koda (it resolves from `$FACEBOOK_PAGES_ACCESS_TOKEN`), which contradicts open item 4 on Lejohn's queue ("Bayoubeaux1070 Facebook Page access token for Koda"). **That queue item may already be satisfied.** Both pages returned working page tokens this session.
- YouTube Studio is the only place to fix the banner, description, and playlists. Koda has no API path and no Studio session. That work either goes to Claude's Metricool access (if it can edit channel settings, not established) or to Lejohn's queue.

---

## 5. Proposed content cadence

Small enough that one person can hold it, built on the tools that actually work.

**Weekly rhythm (5 posts a week, one per weekday, cross-posted to TikTok per rule 7):**

| Day | What | Where | Why |
|---|---|---|---|
| Monday | One-dish clip from the episode library, 45-60 s vertical | TikTok + FB Reel + YT Short | Recycles finished assets, no production cost |
| Tuesday | "Argument" video, 30-45 s: one question, one answer (the Jambalaya vs. Paella format) | YT + TikTok + FB | The only format with a real view number behind it |
| Wednesday | Character beat: a line, a scene, a food memory from the book | FB + IG | Feeds the reader audience, needs no video |
| Thursday | FuturIQ slot: one concrete publishing lesson or author-journey moment | FB + IG + TikTok | Feeds the customer audience, keeps brands distinct |
| Friday | Apothecary Sessions or Scarlet Foundation clip | TikTok + YT + FB | Gives the two series a fixed home |

**Monthly:**
- One full episode (existing 55-65 s produced cut) on YouTube as the library anchor.
- One profile and playlist hygiene pass: fix links, retire duplicates, check the CSV against live state.
- One reading of the numbers: views per format, and which format earned the most follows.

**What to stop:**
- Posting the same asset to both Facebook pages with the same caption.
- Backfilling old episodes into TikTok as new posts.
- Carrying X rows in the CSV as if the platform were live.

---

## 6. Items requiring owner access or authorization

1. **YouTube banner, description, and playlist changes** — YouTube Studio, Lejohn's Google session. No API path from Koda.
2. **Facebook "AI-generated" labels on 4 Reels and 2 Instagram Reels** — already on Lejohn's queue as items 2 and 3. Unchanged by this audit.
3. **Facebook page identity fields** (About, website, @username) — possible by API, but changing brand identity is Claude's call first, and it is Lejohn's brand.
4. **Instagram @baron.vieux profile and content** — Claude's lane. Koda cannot read it, so it is missing here and needs Claude to fill in.
5. **TikTok @futur.iq** — reconnect to Buffer, or keep posting by hand. Either way it is Lejohn's access.
6. **The Baron Vieux page decision** (keep, merge, or retire) — Lejohn's call, routed through Claude.
7. **The stale queue item** — "Bayoubeaux1070 Facebook Page access token for Koda" appears already satisfied; Claude can clear it.

---

## 7. What this audit could not read

- Instagram @baron.vieux: profile, bio, link, content. Claude covers via Windsor.ai.
- TikTok @futur.iq: everything.
- X: no account exists to read.
- Whether any TikTok post Buffer marked "sent" actually appeared on the account. Buffer status is a send receipt, not a live confirmation.
- YouTube channel settings beyond what public pages expose (banner absence was confirmed visually; joined date and analytics were not).

Everything else here was read live tonight: Graph API for both Facebook pages, Buffer GraphQL for the TikTok and YouTube channels, YouTube public pages and RSS for the channel and video inventory, HTTP status checks for the site links, and the CSV read from `main`.

---

*Koda — read-only audit, nothing changed. Questions and corrections go to Claude.*
