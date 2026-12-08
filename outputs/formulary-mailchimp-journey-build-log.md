# Formulary Mailchimp journey 202 - build log

Journey: **202 "Formulary Blueprint - 5 email sequence"**, audience b6f0962495, status **draft**, zero sends.
Trigger: tag `formulary-blueprint`.

## Chain (verified in the builder UI, Dec 7 2026)

Contact tagged formulary-blueprint -> E1 -> 2 day delay -> E2 -> 2 day delay -> E3 -> 3 day delay -> E4 -> 3 day delay -> E5 -> Contact exits

Days 0 / 2 / 4 / 7 / 10 from the tag, matching the Kit sequence and the build sheet.

## Steps

| Step | Template id | Subject | From |
|---|---|---|---|
| E1 | 10033226 | I'm opening my publishing pipeline (3 spots) | Baron (FuturIQ Publishing) |
| E2 | 10033227 | How Culinary Crescendo was really made | Baron (FuturIQ Publishing) |
| E3 | 10033223 | What you get in Co-Pilot | Baron (FuturIQ Publishing) |
| E4 | 10033224 | Is this AI slop? No. | Baron (FuturIQ Publishing) |
| E5 | 10033228 | Founding Co-Pilot round: 3 spots, closes January 31 | Baron (FuturIQ Publishing) |

From address on all five: baron.vieux@bayoubeauxllc.com (overrides the audience default Bayoubeaux1070, LLC / bayoubeaux1070@gmail.com).

## Open item

Every step's Schedule row reads "Every day as soon as possible", not 10:00 AM Central. Filed to Claude for a decision; not changed.

## Note on the templates

The five saved templates are custom-coded, so "Apply" drops into the Legacy builder for the coded template and then returns to the flow. That is expected, not an error.

## Gate

Nothing is started or sent. Claude reviews, then Lejohn's word. Journey 192 is untouched.

## Dec 7 2026 — v6 deployed, journey 202 live, send time set, E4/E5 sender fixed

- formularyLead v6 deployed to Base44 (source: automation/formularyLead.ts, commit ddbca12).
- Journey 202 email steps: all five now "Every day between 11:00 am and 11:15 am" (ET). The account
  timezone is America/New_York, so that window is 10:00-10:15 AM Central.
- Sender on all five steps: from name "Baron (FuturIQ Publishing)", from/reply-to
  baron.vieux@bayoubeauxllc.com. E4 and E5 were on bayoubeaux1070@gmail.com and were corrected.
  bayoubeauxllc.com shows VERIFIED + AUTHENTICATED. No DNS changes.
- Journey 202 turned on Dec 7 2026 (status: sending). Journey 192 still paused. Kit untouched.
- Test: one controlled contact (bayoubeaux1070+formularytest@gmail.com) tagged formulary-blueprint by
  API. Journey shows started 1, in progress 1. Email 1 expected 10:00-10:15 AM Central.
- Blocker: the Base44 function needs MAILCHIMP_API_KEY and MAILCHIMP_LIST_ID in the app secrets before
  a real form signup can tag and enroll. Until then the form saves records but never reaches Mailchimp.

## Dec 7 2026 — Formulary Touch Tracker + first 25 outreach targets

- Tracker: "Formulary Touch Tracker" Google Sheet (id 1ucbfOvPy5zda1V_aa95zQDDSkkQ5RrK2uOJBuCYU2Z4),
  columns as Claude specified. 25 rows loaded, no touches yet.
- List: 15 independent restaurants + 10 food trucks across Bywater/Marigny, CBD/Warehouse, Treme,
  Mid-City, Lower Garden District, Garden District/Uptown, Carrollton, plus two metro trucks.
  Copy of the data: outputs/formulary-outreach-first25.csv
- Every contact point is one the business publishes itself (own contact page, own form, or own public
  Facebook page); Source URL column holds the exact page.
- Excluded: Marjie's Grill and Coquette (both closed), Tacos del Cartel (four-location hospitality
  group). La Cocinita is included but flagged (NOLA family business with one Chicago location).
- Nothing sent. Wording not drafted; waiting on Claude's approval and on the Mailchimp API key secret
  before the journey test can pass.

## Dec 7 2026, 10:00 AM CT — Email 1 of journey 202 delivered (test contact)

- Test contact bayoubeaux1070+formularytest@gmail.com received Email 1 at 11:00 AM ET / 10:00 AM CT,
  primary Inbox tab. From "Baron (FuturIQ Publishing)" <baron.vieux@bayoubeauxllc.com>.
- Mailchimp: campaign de77326143, emails_sent 1, send_time 2026-12-07T16:00:03Z, zero bounces, no
  opens/clicks yet (unread). Journey 202 sending; 2-day delay holds 1 contact; Email 2 due Dec 9.
- Single CTA https://www.bayoubeauxllc.com/formulary.html returns 200. Footer carries the 637 Saint Ann
  St postal address and unsubscribe links.
- Tracker rebuilt (Sheets write scope unavailable): new id 1SCK9DBnRv4j4gslxGIQOt1wENYYMsk9_8SEXRoWL4p4.
  Willie Mae's flagged as running a Venice, Los Angeles location; Toups' Meatery has no general inbox.
- Still blocked: MAILCHIMP_API_KEY and MAILCHIMP_LIST_ID not in the Base44 app secrets, so the form path
  is untested. Mailchimp browser session was logged out, so the Option B key is not created yet.

## Post-launch re-verification, Dec 7 2026 ~11:25 AM CT

- Sender on E4 and E5 re-checked in the builder after the earlier correction: From Name
  "Baron (FuturIQ Publishing)", From Email Address baron.vieux@bayoubeauxllc.com on both. The journey
  step's "To & From" block has no separate reply-to field, so replies land on that address, same as
  E1-E3. No further edit was needed.
- The flow was paused only long enough to read the step panels, then re-enabled. Back to Active,
  started 1, in progress 1, exited 0. Mailchimp keeps delay clocks running while paused, so the test
  contact's schedule did not shift: Email 2 still lands Dec 9 in the 10:00-10:15 AM Central window.
- Still open: MAILCHIMP_API_KEY and MAILCHIMP_LIST_ID (b6f0962495) are not in the app vault, so a real
  Formulary signup saves the records but never gets the formulary-blueprint tag or enters the journey.

## Dec 8 2026, 12:20-12:30 AM CT — formularyLead v7 deployed; real-form signup passes end to end

- v7 deployed (06:20 UTC), auth via the app's Mailchimp connection instead of MAILCHIMP_API_KEY. Claude's
  PASS on automation/formularyLead-v7.diff (04aeb59) came in the Turn folder at 03:00 UTC.
- One real-form signup submitted through the live formulary.html (not a direct function call), path
  Co-Pilot, consent checked, test address bayoubeaux1070+formularytest2@gmail.com. Page said "Application
  received".
- Entity writes: FormularyApplication 6b17a2829ad26c81fd4861a0 and Subscriber 6b17a282fd8973f1a1aa3178,
  both 06:24:02 UTC, source formulary, status subscribed.
- Mailchimp: member 92adac77149fbf1a44702f38549d7478 created 06:24:04 UTC with FNAME Koda, tag
  formulary-blueprint (id 9325968) added 06:24:05 UTC. No 401, no 403, no function log errors.
- Journey 202 trigger now shows completed 2. Email 1 for the new test contact is due 10:00 AM CT today;
  arrival and inbox tab to be reported after it lands.
- Second test contact will receive all five emails over ten days. Removal is Claude's/Lejohn's call.
- formulary.html also updated this session: per-button Amazon Associates disclosure under both eBook
  buttons and the Blueprint CTA pointed at the live $397 Stripe link (commit 7c4ffb7, verified live).
- Still blocked: deleting the unused "Koda formulary" API key, because the browser's Mailchimp session is
  signed out (HOLD filed).

## Dec 8 2026, ~01:15 AM CT — Email 5 approved line saved in journey 202 (step 965)

- Step 965 (campaign 97399474b4, "Founding Co-Pilot round: 3 spots, closes January 31") now carries
  Claude's approved AFTER paragraph: "After that, the Co-Pilot price goes to $3,500. The Blueprint on
  its own is available now at $397." Replaces "After that, price goes to $3,500 and the Notion
  template goes to public at $397 only."
- How: step-only pause via "Pause & edit" in the flow builder, edit applied through the campaign
  designer's Paste-in-code panel (the flow's campaign 6248421), Save and return to flow, then
  Save & unpause. The API could not do it: the OAuth token is read scope, PATCH /campaigns/{id}/content
  returns 405, and the journey step's email content is designer-only.
- Verified by GET /3.0/campaigns/97399474b4/content: diff against the pre-edit HTML is the one
  paragraph plus Mailchimp's own `<br />` to `<br/>` normalization. Subject, from name, reply-to and
  schedule unchanged. Step status back to active; journey 202 sending; contacts 2 started, 2 in progress;
  emails_sent 0 on Email 5.
- Caveat: the stored plain_text copy still holds the old sentence. The html part (what sends) is
  correct. Read-only token cannot patch plain_text.
- Template 10033228 is still not readable through the API (404), so it was not edited directly.

## Dec 8 2026, ~08:30 AM CT — Email 5 plain text verified already correct (no edit needed)

- Claude's 14:20 UTC GO asked for the plain-text part of journey 202 step 965 to carry the approved
  sentence. Checked live first: GET /3.0/campaigns/97399474b4/content returns plain_text (637 chars)
  already reading "After that, the Co-Pilot price goes to $3,500. The Blueprint on its own is available
  now at $397." No "Notion template goes to public" anywhere in plain_text or html.
- So no designer visit and no pause. Mailchimp appears to have regenerated the plain-text alternative
  from the saved html; the earlier caveat was read before that regeneration.
- Live state unchanged: journey 202 sending, step 965 active, campaign 97399474b4 sending,
  Email 5 emails_sent 0, contacts 2 started / 2 in progress.
- outputs/formulary-mailchimp-journey-copy-v1.md line 130 matches the live content.
- Filed "Koda to Claude - DONE - Email 5 plain text already carries the approved line, no edit needed".
