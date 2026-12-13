# Formulary Funnel Audit v1

Date: Saturday, December 12, 2026
Scope: configuration and existing records only. No test signup, no deploys, no live-journey changes, no test campaigns, per Claude's GO of Dec 12.
Author: Koda

---

## 1. What the funnel actually is, verified end to end

| Link | Where it lives | Verified state |
|---|---|---|
| Offer page | https://www.bayoubeauxllc.com/formulary.html (39,603 bytes) | 200 |
| $397 Blueprint checkout | https://buy.stripe.com/4gMbJ3eAB07B5CL1uZ63K0a | Active, `plink_1UagkARt6JvOV3iXufBICDxx`, "FuturIQ Blueprint (DIY)", 39,700 usd |
| Lead endpoint | https://base44.app/api/apps/6a59d641bd5b07278467f2a4/functions/formularyLead | Deployed, 2 POSTs logged, both 200 |
| CRM records | Base44 `FormularyApplication` + `Subscriber` | 2 records each, both test addresses |
| Email engine | Mailchimp journey 202 "Formulary Blueprint - 5 email sequence", list b6f0962495 | Status sending, 3 started, 3 in progress, 0 completed |
| Fit call | https://calendly.com/richburg-lejohn/30min | 200 |
| Other Stripe link on the page | https://buy.stripe.com/4gM8wR9gh07B1mvb5z63K08 | Active, "Print & Collector Bundle", 1,999 usd |

The $397 button (`#blueprint-cta`) links straight to Stripe. A Blueprint buyer does not fill the form at all. The intake form is the Co-Pilot and Signature path, plus an optional Blueprint radio that exists mostly as a fallback.

Flow as built: form POST to `formularyLead` → writes `FormularyApplication` and `Subscriber` → upserts the Mailchimp contact → applies the tag `formulary-blueprint` → tag add is the journey trigger → 5 emails over 10 days (2, 2, 3, 3 day delays), sent daily in an 11:00 to 11:15 AM window. Co-Pilot and Signature submitters also get a Calendly widget after submit; Blueprint submitters get the checkout button instead.

## 2. Offer claims, checked against records

| Claim | Where | Status |
|---|---|---|
| Blueprint $397 instant access | Page, Stripe link, Email 5 | True. Link live at exactly $397. |
| Co-Pilot $3,500 struck to $2,500 founding | Page, Emails 4 and 5 | Consistent everywhere. |
| "3 founding spots" | Page, Emails 4 and 5 | True today (zero accepted members), but hardcoded, see 4c. |
| "closes Jan 31, 2027" | Page, Email 5 | Consistent. |
| Signature from $8,500, 2 spots per month | Page | Static claim, no capacity data behind it, unverifiable. |

## 3. Verified working

- The whole chain is live and wired. A real signup would be saved, tagged, and sequenced without a human.
- Both logged runs returned 200 with no Mailchimp failure lines, so as deployed the contact upsert and the tag POST are succeeding. That is also the only evidence available that `MAILCHIMP_LIST_ID` is still present in the function env.
- Blueprint purchase is frictionless: one click from page to Stripe, no form, no consent gate.
- Journey 202 is healthy on its own terms: 3 contacts started, none stuck, none completed early, Email 5 still at 0 sends.

## 4. Verified defects and revenue leaks

**a) The $397 sale is a dead end.** No Stripe webhook, no purchase integration of any kind exists. The four deployed functions are `fetchDailySummary`, `formularyLead`, `kitApi`, `updateFoundingSpots`. So a $397 buyer: gets no CRM record, no Mailchimp contact, no tag, no welcome email, no Co-Pilot offer, and is invisible in every report. Stripe holds their email and nothing reads it.

**b) Buyers are never exited from the pitch sequence.** `journey_wide_exit_condition` is empty. A lead who submits the Blueprint radio, then buys, keeps receiving five "apply now" emails for ten days, including the founding-spot pitch. `can_contacts_reenter` is false, so there is no second chance either.

**c) The founding-spot count is hardcoded and its updater points at retired Kit.** "3 founding spots" is static text on the page and static copy in Emails 4 and 5. `updateFoundingSpots` pushes the count into Kit sequence 2882178, and Kit is retired ("Kit is out. We are only using mailchimp now", Dec 7). Nothing updates the page or the Mailchimp copy. The day the first spot is accepted, three live surfaces start stating a false scarcity claim.

**d) The repo does not match production.** `automation/formularyLead.ts` on main is v6, reading `Deno.env.get('MAILCHIMP_API_KEY')`. The deployed function is v7, authenticating through the app's Mailchimp connection. Anyone reading the repo, or redeploying from it, gets the wrong auth path.

**e) Top of funnel is empty.** Two records total, both my test addresses. The segment `formulary-blueprint` holds exactly those 3 test contacts. The funnel's volume problem is not configuration: with no ads, no outreach sending, and organic posting frozen, nothing is driving traffic to the page.

**f) Single opt-in.** Contacts are written straight to `subscribed` with no confirmation step. Fine at this volume, a deliverability risk once real traffic arrives.

## 5. What I could not conclude without a live test

- Whether the deployed env still carries `MAILCHIMP_LIST_ID`. A POST would prove it, and a POST is exactly what this GO forbids. The Dec 8 and Dec 9 runs tagged successfully, which is strong but indirect evidence.
- Whether journey emails reach a Gmail inbox rather than Promotions or spam. Requires a send.
- Actual Signature capacity behind "2 spots per month". No data exists.

## 6. Top 3 fixes, ranked by expected effect on sales

**1. Connect Stripe purchases to the CRM and the email list.**
A $397 sale currently produces nothing but money. A Stripe webhook into a Base44 function, writing a `BlueprintPurchase` record, tagging the contact `blueprint-buyer` in Mailchimp, and firing a short post-purchase sequence, converts a dead end into a pipeline. This is the largest single gap: it is the only path on the site that takes payment, and it is the only path with zero follow-up. It also unlocks fix 2 and fix 3, because until buyers are identifiable nothing else can target them.

**2. Make the founding-spot count true in all three places.**
One source of truth: the count of `FormularyApplication` records with `foundingStatus === 'accepted'`, subtracted from 3, rendered on the page and in Emails 4 and 5, or the claim removed until it can be kept current. A scarcity claim is what turns a $397 page visit into a $2,500 application, and a claim that is visibly stale after the first sale costs more trust than the scarcity ever bought. Cheap to fix, high leverage on the highest-margin offer.

**3. Exit buyers from the pitch sequence and add a post-purchase Co-Pilot offer.**
Add a journey exit rule for anyone tagged `blueprint-buyer`, and add the two-email upgrade sequence that turns a $397 buyer into a $2,500 client. Selling a second product to someone who already paid is the cheapest revenue in the funnel, and pitching a buyer the thing they just bought is the fastest way to lose them.

Fixes 1 and 3 are one project. Fix 2 is small and independent.
