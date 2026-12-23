# Pipeline Tool Capabilities — Who Actually Does What
### Created: 2026-09-03

This is the routing table for the "Claude as pipeline core" model (see the standing rule in `references/drive-folder-reference.md`). The point: when something can't be done directly one way, check this list for who *can* before defaulting to "here's a script to copy and paste." Copy-paste-for-Lejohn is the last resort, not the default.

## Where each account lives (2026-12-22; this table wins over older notes below)

| Account | Source | Notes |
|---|---|---|
| Instagram baron.vieux | Buffer | Posting and post stats. No comment or DM replies through this route. |
| Instagram futuriqpublishing | Windsor.ai | The one account on Windsor's Free plan. Connected by Facebook Login, which cannot reply to comments. |
| TikTok baronvieux | Buffer | |
| TikTok futur.iq | Koda stages, Lejohn publishes | Unchanged |
| LinkedIn (Lejohn, personal) | Buffer | |
| YouTube | Metricool | |
| Facebook pages | Koda, Graph API | |
| Facebook Ads (account 995620376640220) | Meta Ads connector | Reconnected 2026-12-22. Paid ads only. |

Windsor.ai Free allows one selected account. Selecting a second pauses all reads there. Do not re-add Facebook Ads, TikTok or baron.vieux to it.

## Live tool access (as of 2026-09-04) — direct, no human hop needed

**Getting a video/image to Buffer at all — the public-URL trick.** `create_post`'s assets need a direct, fetchable URL, not a local file. This repo is a **public** GitHub repo, so `https://raw.githubusercontent.com/richburglejohn-dotcom/publishing-team/main/<path>` works directly — 200, no redirect, range-request support confirmed. Any file already committed to the repo can be posted this way without needing Koda's `media.base44.com` hosting trick.

**YouTube via Buffer — Shorts force portrait, regardless of which cut you send.** Buffer classifies anything short-duration as a YouTube Short and will reject a landscape (1280x720) asset with "Video must be vertical (portrait orientation) for YouTube Shorts" even if you didn't ask for Shorts specifically. Confirmed 2026-09-04 posting the Roe Velvet video — the horizontal cut was rejected, the vertical (1080x1920) cut posted fine. **Always send the vertical cut for a YouTube post via Buffer** unless the video is long enough that Buffer treats it as a regular upload instead.

**No Short-vs-regular toggle exists — confirmed 2026-09-05 via full schema check.** `YoutubePostMetadataInput` only has title/categoryId/privacy/license/embeddable/madeForKids/notifySubscribers/isAiGenerated — nothing controls Shorts classification, and Buffer doesn't merely default to Shorts, it hard-rejects a landscape asset rather than posting it as a regular upload. Getting the same video onto the channel's regular Videos tab (not just Shorts) needs a native YouTube Studio upload — Lejohn-manual, no connector for it exists here (checked `ListConnectors` — Google Calendar/Drive only, no YouTube/Google-content connector).

**No YouTube Community-tab posting anywhere — confirmed 2026-09-05.** Searched Buffer's entire GraphQL schema (`__schema.types`) for anything Community-related — nothing exists, for any platform, not just YouTube. No other connected tool reaches it either. Would need a new connector, not a config change.

**Buffer** — organic social publishing and scheduling. `create_post` publishes or queues directly to a connected channel (`shareNow`, `addToQueue`, `customScheduled`). Connected channels as of 2026-12-22 (Free plan, 3 of 3 used): **Lejohn Richburg** (LinkedIn personal profile, channel id `6b2afc8901be4a856cbb0267`, https://www.linkedin.com/in/lejohn-richburg-b93081427/), **baron.vieux** (Instagram) and **baronvieux** (TikTok, book brand). **YouTube was disconnected from Buffer on 2026-12-22** to free the slot for LinkedIn; YouTube goes through Metricool only (see below), so the "YouTube via Buffer" notes above are history. **baron.vieux Instagram posts go through Buffer from 2026-12-22**, no longer Windsor.ai. `futur.iq` TikTok is intentionally *not* here — see Koda entry below.

**Meta Ads (Marketing API)** — paid/advertising only: campaigns, ad sets, ad creatives, custom audiences, catalogs, pixels, A/B tests, IG media discovery for boosting. **Does not create organic posts** — its closest equivalents (`ads_create_creative` with `object_story_id`, Partnership Ads) boost or reference an *existing* organic post, they don't publish one. If the ask is "run this as an ad" or "boost this post," this is the tool. If the ask is "just publish it," that's Buffer.

**Base44 (Koda)** — the renamed continuation of the original "Solene" Base44 Agent (that old account is being kept, not migrated — see `references/base44-old-account-full-export-2026-08-24.md`). Koda is a Base44 **Agent** (superagent), not an **App** — Claude's Base44 MCP tools (`list_user_apps`, `query_entities`, etc.) only see Apps and cannot query or message Koda directly. Everything Claude knows about Koda's work comes from what Koda commits to this repo (`automation/COORDINATION.md` for the Kit/formulary code, `outputs/*.md` post packages for content) — never assume Koda's live status without that kind of evidence.

Koda's actual scope, confirmed 2026-09-04:
- **Facebook:** Bayoubeaux1070 page + Baron Vieux page. **Real API access (Meta Graph API), not browser automation** — corrected 2026-09-04, per Lejohn: "Koda doesn't use browser for FB and IG. It does it the same way," i.e. the same category of direct Graph API call Claude uses via Windsor.ai/Meta Ads, just with a token that has publish scope Claude's connectors currently don't.
- **Instagram:** Baron.Vieux + FuturIQ profiles. Same — real API access, not browser. **Note (2026-09-05): Baron.Vieux specifically can now also be posted directly by Claude via Windsor.ai** (see below) — Koda's IG access to that one profile is now redundant with Claude's, not the only path. FuturIQ IG still Koda-only.
- **TikTok (`futur.iq`):** Koda's own remote-browser automation, not via Buffer — **this is the one platform where Koda is actually driving a browser**, not FB/IG. Koda can stage everything — caption, hashtags, title, settings — but **cannot attach the media file itself for TikTok specifically** (confirmed 2026-09-04: the browser can drive every other step but not TikTok's upload widget). **Working model: Koda stages the full post, Lejohn does the one manual step of attaching the file and publishing.** Note Koda can also bypass this entirely for URL-based assets by calling Buffer's `createPost` API directly — but that requires the target channel connected in Buffer, trading away a Buffer slot.

**Instagram — LIVE as of 2026-09-05 for Baron.Vieux specifically, no Koda hop needed for that one account.** Claude can publish directly to Instagram via the Windsor.ai connector (`create_video_post`/`create_image_post`/`create_carousel_post`/`create_story` against account `17841442720360055`, "Baron Vieux (baron.vieux)"). Getting here took three separate fixes, all now done for this account: (1) Windsor.ai write actions enabled account-wide (Settings → API Access → "Enable write actions for Claude, ChatGPT & API"), (2) the Instagram connection reauthorized with `instagram_content_publish` permission (it was originally connected without it — Windsor returned a clear permission error until this was fixed), (3) Windsor.ai enabled for this chat specifically (`enabledInChat`, separate from account-level connection — toggled per-session, not just per-account). First real post through this path: Roe Velvet Reel, media id `18122691977486654`, published 2026-09-05. **For any future IG post to Baron.Vieux, just call it directly — no more staging-for-Koda needed for this specific account.**

**FuturIQ IG (`17841438366661152`, futuriqpublishing) — LIVE as of 2026-09-09.** Hit the same `instagram_content_publish` permission error Baron.Vieux had before its 2026-09-05 fix; Lejohn reauthorized via Windsor.ai's connect flow, but the first retry immediately after still failed with the identical error — took a few minutes to actually propagate before the same call succeeded. First post through this path: FuturIQ launch post, media id `17971715199134057`, published 2026-09-09. **For any future FuturIQ IG post, call it directly — same as Baron.Vieux.** Worth remembering the propagation-delay lesson if a similar reauth-then-immediate-retry pattern shows up again.

**Facebook still has no API path from Claude's side, but Meta AI covers it manually (per Lejohn, 2026-09-09).** Both Windsor.ai's `facebook` connector and the Meta Ads MCP tool only expose ad/boost actions (`boost_post`, `create_ad`, etc.), no organic page-post action; whatever token Koda's FB access uses has a publish scope neither of Claude's connectors currently has. But Meta AI (the consumer product, manual/Lejohn-driven — see "No direct access" below) can post directly to Facebook from within Meta's own apps, since it's built into that ecosystem. So Facebook organic posting has two human-hop options now: Koda (staged, real Graph API), or Lejohn posting through Meta AI directly. Still no route for Claude to do it directly without a connector with `pages_manage_posts`-equivalent scope.

**Metricool — connected 2026-09-05, YouTube linked and usable.** Solves the YouTube Short-vs-regular-upload gap Buffer can't (`youtubeData.type`: `"video"` or `"short"`, an explicit toggle). Lejohn linked the YouTube channel (`UCtWwedsXe1zQ1cGGKb0z9QA`) same day — `createScheduledPost` calls need `blogId: "6854241"` (the Metricool brand id) and `providers: [{"network":"youtube"}]`. Not yet used for an actual post — the next YouTube upload that needs to land as a regular video (not a Short) should go through this instead of Buffer. Only YouTube is linked so far; other networks would need linking separately in Metricool's dashboard if ever wanted there. No Community-post support found here either — same gap as Buffer, this isn't scheduler-specific.

**ElevenLabs — connected 2026-09-08, real generation API (video, image, speech), not just Lejohn's manual "Flow" UI.** `creative_generate_video`, `creative_generate_speech`, `creative_generate_image` plus a full canvas system (`creative_create_flow`, `creative_attach_reference_file` for locked reference images, `creative_get_flow_run_status` to poll). Claude can generate directly instead of handing off copy-paste prompts. Confirmed 2026-09-08 on the Baron Vieux Episode 1 pilot (`references/baron-vieux-episode1-darkroux-elevenlabs-v1.md`) — `gemini-omni-1.1-flash` wired to a locked reference image produced the best character/setting consistency of any tool tried this week (Flow and Meta AI both drifted on setting or embroidery; this didn't). Also has a cloned "Baron Vieux" voice already in the workspace for narration — real voice, not an approximation.

**Real constraint: workspace credit quota, not per-request cost.** Each ~10s video costs ~6,105 credits (~$1.11) against a 130,810 total quota shared across all ElevenLabs use (Lejohn's manual testing included) — it can run out mid-batch regardless of Claude's own spend that session. Check remaining quota before committing to a multi-scene batch; a `quota_exceeded` error mid-run isn't a bug, it means the shared pool is empty until reset or top-up.

**GitHub / git** — the actual canon store. Nothing character art or content-related is real for the rest of the pipeline until it's committed here (see the approval-hub standing rule).

**Google Drive / Gmail / Calendar** — read/write file and communication access, already covered by the daily automation check.

**Mailchimp (the reader newsletter/welcome sequences) — connector live, domain fully authenticated as of 2026-09-30.** `docs/index.html`'s "Join the Table" newsletter section (repeated on every page) links out to a Mailchimp signup page at `http://eepurl.com/vrscSK4vGZ`. This is a **separate list from the Formulary/Blueprint one**: the Formulary lead form (`docs/formulary.html`) POSTs to Koda's Base44 backend function, which creates a subscriber in **Kit (ConvertKit)** and auto-enrolls them in an existing "FuturIQ Blueprint Launch" sequence — that path is Koda's, not Claude's, and not Mailchimp.

Domain/sending setup (2026-09-30): `bayoubeauxllc.com` is authenticated in Mailchimp (DKIM + DMARC records verified) and has its own mailbox via **Zoho Mail** (MX/SPF/DKIM all verified on Namecheap DNS) — sending address is **`baron.vieux@bayoubeauxllc.com`**, replacing any Gmail-based sender. No more deliverability/authentication gap on outbound campaigns.

Tool limitations worth knowing before using `edit_campaign`: it resolves `campaign_id` two ways — an exact UUID, or a fuzzy title/index match **against a campaigns list already loaded into the current session's context** (from an earlier `campaign_planner` or `save_to_mailchimp` call in that same session). A fresh session has no such list, so a descriptive-string `campaign_id` will hard-fail with "must be a valid UUID from the current session" rather than silently resolving — confirmed 2026-09-28/30. There is no tool here to list existing draft campaigns or their IDs (`get_analytics` only covers sent/performance data, not drafts). Practical implication: either work within one continuous session from `campaign_planner`/`save_to_mailchimp` through to `edit_campaign` so the context list stays populated, or get the real UUID from Lejohn (Mailchimp's UI shows it in the campaign's edit URL). Automations/workflows/welcome-series are explicitly **out of scope** for this integration per its own `get_capabilities` tool — don't route a "set up a welcome automation" request through `campaign_planner` or `edit_campaign`.

Also note: `docs/thank-you.html`'s inline signup form is an unwired placeholder (`js/main.js` just shows a fake "you're on the list" message) — not connected to Mailchimp or anything else yet.

## No direct access — has to run through Lejohn

**Meta AI (the consumer image/video generation product)** — no API connector exists for this from here. Every Meta AI generation in this pipeline is Lejohn (or whoever's driving it) prompting it directly and dropping the result into Drive. This is the one leg of the pipeline that is genuinely manual right now — not a workaround, a real gap. If a connector for it becomes available, it goes in this file's "Live tool access" section. **Also covers Facebook organic posting (per Lejohn, 2026-09-09)** — Meta AI can post directly to Facebook from within Meta's own apps, so it's a second manual option alongside Koda for anything that needs to land on Facebook.

**TikTok media attachment** — see the Koda entry above. Everything else about a TikTok post can be staged by Koda; attaching the actual video/image file and publishing is Lejohn's step.

**Buffer channel connect/disconnect** — confirmed 2026-09-04 via GraphQL schema introspection: Buffer's public API has no mutation for connecting or removing a channel (`removeChannel` exists only as a `ChannelAction` on the UI side, not in `Mutation`). Any channel-list change needs Lejohn in Buffer's own Settings UI — Claude can verify the resulting state with `list_channels` but can't cause the change.

## The actual rule this file exists to support

When a task needs "post/publish/schedule something," check here first:
1. Straightforward organic post/schedule → **Buffer**, directly (YouTube → **Metricool**, not Buffer, since 2026-12-22).
2. Turning an existing post into a paid ad → **Meta Ads**, directly.
3. Needs a new image/video generated by Meta AI → **Lejohn**, with a specific prompt spec from the request queue (`references/character-generation-request-queue.md`) — not a vague ask.
4. Needs the ScheduledPost log updated or Solene's browser-staged posts touched → **Base44**, directly.
5. Needs an email/welcome-sequence loaded or edited for readers → **Mailchimp**, directly (see entry above for the `edit_campaign` UUID caveat) — not the same list or path as the Formulary/Blueprint sequence, which is Koda's via Kit/ConvertKit. Automations/welcome-series specifically are out of scope for this integration — Lejohn-manual in the Mailchimp app.
6. Anything else that looks like it needs a human hand on a keyboard for a *specific, named* reason (e.g. Meta AI's chat UI, TikTok's manual-post rule above) → say so explicitly, name the reason, and hand over exactly what's needed — not a generic "you'll have to do this part."

Keep this file updated as connectors change — a tool disconnecting or reconnecting between sessions is common (see the ambient reconnect/disconnect notices), so re-check live availability before assuming a capability listed here still needs a human hop, or vice versa.

## Koda verified inventory (2026-11-11 evening CT, from Koda's Turn-folder doc "Social capability inventory")

Koda posted nothing; everything below was read-only or from past real posts. Untested items are marked.

- **Facebook Pages (Bayoubeaux1070, Baron Vieux):** Graph API via page token in Base44 secrets. Can publish text/photo/video (page videos become Reels), read page insights, send and read Messenger DMs. Last real post: Dark Roux Ep 1 video, 2026-09-12. **Cannot** reply to or moderate comments (`pages_manage_engagement` not granted — a Lejohn permission grant). Cannot set the AI-content label via API.
- **Instagram (Baron.Vieux, FuturIQ):** Koda can publish via Graph API / `instagram` connector; comment and DM scopes are granted but **never exercised**. Claude also posts to both via Windsor.ai. **Two agents on two rails to the same accounts caused the 2026-09-12 duplicate** — until Lejohn approves a single owner per account, write any IG post to the Turn folder before posting.
- **TikTok:** `tiktok` connector is read-only. `baronvieux` posts via Buffer with a public URL (last: 2026-09-11). `futur.iq` is still browser-staged only; Lejohn attaches the file and publishes (unchanged since 2026-09-04).
- **YouTube:** Koda had only the Buffer channel (disconnected 2026-12-22, so Koda now has no YouTube route) and **never published** to it; no Community tab, no editing a published video, no analytics. Claude posts via Metricool (regular video vs Short toggle).
- **LinkedIn:** connected in Buffer 2026-12-22 (Lejohn's personal profile only; no company page was offered). Posts go out under his own name. Rule 3 does not name an owner yet, so nothing posts there until it does.
- **Reddit, Threads, Pinterest:** no route. Buffer supports Threads/Pinterest only if Lejohn connects channels.
- **Scheduling:** Buffer only. Koda's Facebook and Instagram Graph posts publish immediately.
- **Comments across platforms:** not possible as a cross-platform sweep today (IG plausible, untested; FB read-only; TikTok/YouTube none).
- **Failure behavior:** Koda stops on login prompts, captchas and verification, and checks whether an action already succeeded before retrying after a timeout.
- **Credentials:** API tokens in Base44's secret store; TikTok browser automation inherits Lejohn's signed-in Chrome profile, no stored passwords.
- **Koda approval rule (its own):** will not publish or delete on a channel it has not posted to before, email or DM real people, edit or delete live posts, spend money, or touch comments without explicit approval.

## Account ownership (approved by Lejohn 2026-11-12)

One owner per account; a non-owner does not post there. Instagram: Claude, baron.vieux via Buffer and futuriqpublishing via Windsor.ai (changed 2026-12-22). Facebook pages: Koda via Graph API (Baron Vieux today; Bayoubeaux1070 once Koda holds its token). YouTube: Claude via Metricool. TikTok baronvieux: Claude via Buffer. TikTok futur.iq: Koda stages, Lejohn attaches and publishes. Whoever posts adds the CSV row in the same step. Full rules: `references/agent-standing-rules.md`.
