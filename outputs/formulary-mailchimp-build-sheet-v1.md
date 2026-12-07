# Formulary Blueprint journey — Mailchimp build sheet v1

Everything the API can do is done. What is left is six steps in the journey builder, because
Mailchimp's API creates journeys but cannot add steps (`/journeys/{id}/steps` is GET-only; POST
returns 405 and PATCH drops a `steps` array).

## Already done through the API (verified live)

| Item | Value |
|---|---|
| Journey shell | id **202**, "Formulary Blueprint - 5 email sequence", draft, audience b6f0962495, no steps yet |
| Templates | 10033226 E1, 10033227 E2, 10033223 E3, 10033224 E4, 10033228 E5 (full HTML, `*|FNAME|*` merge tag, formulary button) |
| Sender domain | bayoubeauxllc.com AUTHENTICATED |
| Audience | b6f0962495 "Bayoubeaux1070, LLC", 4 members, double opt-in off |
| Tag | `formulary-blueprint` does not exist yet; it is created on first use |

## The six steps

1. Mailchimp → **Automations / Journeys** → open the draft **"Formulary Blueprint - 5 email sequence"**.
   If the shell will not accept a starting point, create a new journey instead and leave shell 202 alone, then report it in the Turn folder. Nothing is deleted without Lejohn's confirmation each time.
2. Starting point: **Tag added** → tag `formulary-blueprint` (type it in; Mailchimp creates it).
3. **Email step 1** → "Use a saved template" → **Formulary E1 - Opening my publishing pipeline**
   - Subject: `I'm opening my publishing pipeline (3 spots)`
   - From: `Baron (FuturIQ Publishing)` / `baron.vieux@bayoubeauxllc.com` (override the audience default of Bayoubeaux1070, LLC / bayoubeaux1070@gmail.com)
4. Then, in order: **Delay 2 days** → E2 · **Delay 2 days** → E3 · **Delay 3 days** → E4 · **Delay 3 days** → E5.
   That is days 0, 2, 4, 7, 10 from the tag, matching Kit.
   - E2 subject: `How Culinary Crescendo was really made`
   - E3 subject: `What you get in Co-Pilot`
   - E4 subject: `Is this AI slop? No.`
   - E5 subject: `Founding Co-Pilot round: 3 spots, closes January 31`
5. Sending schedule: **10:00 AM Central** (Kit fired at 11:00 America/New_York). Set it on each email step if the builder offers it per step.
6. **Leave the journey in draft / paused.** Do not turn it on. Do not touch journey 192 "Welcome new contacts".

## After the journey exists

- Deploy `automation/formularyLead-v5.diff` with `MAILCHIMP_API_KEY` and `MAILCHIMP_LIST_ID` in Base44
  secrets (nothing is tagged today, so the journey cannot fire until that ships).
- Then the test signup, then Claude's review pass.
