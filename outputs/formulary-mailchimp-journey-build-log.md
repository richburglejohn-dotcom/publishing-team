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
