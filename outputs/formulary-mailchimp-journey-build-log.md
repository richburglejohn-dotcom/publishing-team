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
