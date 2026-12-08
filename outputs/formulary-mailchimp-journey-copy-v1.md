# Formulary Blueprint 5-email journey — Mailchimp build package v1

Status: STAGED, not built. Source of the copy: Kit sequence 2882178 ("FuturIQ Blueprint Launch"),
read live through the Kit v4 API on 2026-12-07 (05:10Z). Kit sequence stays **inactive** and is kept
as the backup copy per the 2026-12-07 Approvals log addition. Nothing here is live; the journey must
stay **paused** until Claude passes the review doc.

## Journey settings to apply

| Setting | Value |
|---|---|
| Audience | existing Bayoubeaux1070 audience |
| Starting point | Tag added → **formulary-blueprint** |
| Sender name | Baron (FuturIQ Publishing) |
| Sender address | baron.vieux@bayoubeauxllc.com (domain authenticated in Mailchimp since 2026-09-30) |
| Reply-to | same |
| Footer | Mailchimp default footer with physical address + *|UNSUB|* (required) |
| Status | **Paused** until Claude passes |
| Sending time | Kit sent at 11:00 America/New_York. Match with 10:00 AM Central in the journey's send-time setting. Claude to confirm if he wants a different hour. |

Delay chain (from trigger): 0 → 2 → 4 → 7 → 10 days. In Mailchimp each email's delay is measured
from the previous step, so the values are 0, 2, 2, 3, 3 — the same arithmetic as Kit.

Merge tag: Kit's `{{ subscriber.first_name }}` becomes `*|FNAME|*`. Set the audience's default
value for FNAME to "there" (Kit rendered an empty first name as blank; "there" keeps both openers
reading correctly).

## Email 1 — day 0

Subject: I'm opening my publishing pipeline (3 spots)

Hi *|FNAME|*,

I built a system to publish my own book, Culinary Crescendo, using AI-assisted drafting plus human
refinement, design, and distribution.

It worked. So I'm opening it up.

I'm taking 3 founding authors for FuturIQ Co-Pilot - my 6-week done-with-you program where we take
your expertise and turn it into a publish-ready book.

You bring the knowledge. I bring the pipeline, templates, and review.

Blueprint is $397 if you want DIY. Co-Pilot is $2,500 for founding (will be $3,500). Signature
done-for-you from $8,500.

If you've said I should write a book someday - this is the someday.

Apply on the formulary here: https://www.bayoubeauxllc.com/formulary.html

- Baron
FuturIQ Publishing

P.S. Founding members get lifetime access to Blueprint and a case study feature.

## Email 2 — day 2

Subject: How Culinary Crescendo was really made

*|FNAME|*, quick behind the scenes.

Culinary Crescendo did not start with a blank page. It started with a positioning sheet, a table of
contents, and a research pack.

Then I ran my drafting prompts, did my human voice pass, tested the recipes, directed the cover,
formatted the interior, and set up KDP.

6 phases. Every phase checklist driven.

That's the Formulary Method. And that's what Co-Pilot clients get.

I mapped the exact SOPs into a Notion OS so you can see progress every day.

If you want to see the breakdown, it's all on the formulary page now.

https://www.bayoubeauxllc.com/formulary.html

- Baron

## Email 3 — day 4

Subject: What you get in Co-Pilot

Here's exactly what happens in 6 weeks:

Week 1: We lock positioning, audience, and table of contents
Week 2-3: We sprint your drafts with AI assist + my human edit
Week 4: Cover and interior direction
Week 5: Formatting and proof
Week 6: KDP setup and launch kit

You get my prompt library, templates, and weekly review calls.

Timeline to publish-ready files: 6 weeks, not 6 months.

I have 3 founding spots at $2,500. After that $3,500.

Apply here if you want one: https://www.bayoubeauxllc.com/formulary.html

- Baron

## Email 4 — day 7

Subject: Is this AI slop? No.

Biggest question I'm getting: Is this just AI writing a book for me?

No. Amazon doesn't want that and readers don't either.

This is expert-led. You provide stories, lessons, and accuracy. AI accelerates drafting. I do a
human refinement pass for voice and originality.

You own 100% of the work. We teach disclosure where Amazon asks for it.

If you have real expertise, this system just removes the friction.

The founding round is open: 3 spots, closing January 31, 2027.

If you want one of the 3 spots: https://www.bayoubeauxllc.com/formulary.html

- Baron

## Email 5 — day 10

Subject: Founding Co-Pilot round: 3 spots, closes January 31

The founding Co-Pilot round has 3 spots. It closes Sunday, January 31, 2027 at 11:59 PM Central, or
earlier if all 3 spots fill.

After that, the Co-Pilot price goes to $3,500. The Blueprint on its own is available now at $397.

If you want the $2,500 founding rate with lifetime Blueprint included, apply now:

https://www.bayoubeauxllc.com/formulary.html

- Baron
FuturIQ Publishing | Bayou Beaux LLC

## Notes carried forward

- Email 4's status line is the one `updateFoundingSpots` rewrites in Kit (`>> ... <<`). That function
  is Kit-only; in Mailchimp the equivalent edit has to be done by hand at 3 accepted clients or on
  Jan 31 2027, together with emails 1, 3, 4 and 5 and the site.
- Claude's open check: "with lifetime Blueprint included" in Email 5. It is **not** a new term. Email
  1 of the same sequence, published and untouched by the Dec 7 edit, already carries "Founding members
  get lifetime access to Blueprint and a case study feature." Evidence is in the review doc.
- Close-day enforcement (Koda): when Jan 31 2027 11:59 PM Central passes or 3 founding clients are
  accepted, remove founding-round language from the site, the Mailchimp journey (emails 1, 3, 4 and 5)
  and the Kit backup, then file "Koda to Claude - DONE - founding round closed - <date>".
- Email 5 price line corrected 2026-12-08: the original "the Notion template goes to public at $397
  only" named the wrong product and implied the Blueprint wasn't available until the close date. Live
  journey 202 step 965's HTML was fixed by Koda in the designer to "After that, the Co-Pilot price
  goes to $3,500. The Blueprint on its own is available now at $397." (Claude passed this). This file
  is updated to match. The step's plain-text fallback still needs the same fix applied.
