# Agent standing rules (Claude, Koda, Peekabeaux)

Approved by Lejohn in Claude's chat on 2026-11-12 (CT). These five rules came out of the Nov 11-12 session, where each gap below cost real time. They add to the existing rules (flag and hold; nothing goes live until Claude checks and Lejohn approves; no retry on a policy refusal; Koda posts code and waits for Claude's "approved" before deploying). They replace nothing.

**Naming (Lejohn, 2026-11-13):** the Flow/ElevenLabs agent was previously called "Muse" in this repo. His actual name is **Peekabeaux**, and he is male (he/him) — an earlier misgendering in this repo's history is noted, not corrected retroactively in old log entries. Use "Peekabeaux" in every new doc or message from here on.

## 1. Approvals travel through one doc

Lejohn gives most approvals in Claude's chat, which Koda and Peekabeaux cannot see. On Nov 12 Koda held an approved Facebook task for about an hour for that reason.

- Claude records every approval Lejohn gives in chat in the Turn folder doc **"Approvals log - Lejohn's decisions"**: date and time (CT), Lejohn's words or a close paraphrase, and the exact scope.
- Koda and Peekabeaux treat an entry as Lejohn's approval for exactly the items listed, and nothing wider. They do not wait for Lejohn to repeat it in their own chat.
- Anything Lejohn says directly to an agent overrides the log.
- The log never covers spending money, deleting anything, creating accounts, or changing account settings. Those are confirmed with Lejohn directly each time.
- Claude writes only what Lejohn actually said. A Claude proposal Lejohn has not answered is not an approval and is not logged as one.

## 2. Whoever posts, logs, in the same step

Three Ep 1 podcast clips sat on Facebook from August with no log row, so the cascade looked unposted in November.

- The agent that publishes or schedules a post adds the row to `outputs/scheduled-posting-lookup.csv` in the same working step: date, platform, source file, heading, and a note with status, account or page id, and post or video id.
- Koda commits the row himself for Facebook posts. Claude does the same for its accounts.
- A post that is scheduled is logged SCHEDULED, then updated to PUBLISHED only after the post id is confirmed.
- After a timeout, check the account for the post before retrying.

## 3. One owner per account

Two agents posting to the same Instagram account on different rails caused the Sep 12 duplicates.

| Account | Owner | Rail |
|---|---|---|
| Instagram: Baron.Vieux, FuturIQ | Claude | Windsor.ai |
| Facebook pages (Baron Vieux; Bayoubeaux1070 once Koda holds its token) | Koda | Graph API |
| YouTube | Claude | Metricool |
| TikTok baronvieux | Claude | Buffer |
| TikTok futur.iq | Koda stages, Lejohn attaches the file and publishes | Browser |

A non-owner does not post to an account. If the owner is unavailable, the task waits or goes to Lejohn.

## 4. The folder is checked on a schedule, and Lejohn's time follows his calendar

Lejohn asked "check folder" by hand many times on Nov 12, mostly while he was at his other job.

- The Turn folder is checked hourly by a scheduled task covering every agent (Peekabeaux, Koda, Gemini, Meta AI drops). Claude answers the agents in the folder so work keeps moving. Scheduled tasks cannot run more often than hourly; during a live session Claude adds tighter in-session checks when Lejohn asks.
- Each check reads Lejohn's Google Calendar first (Lejohn, 2026-11-12: "apply according to my schedule. Use my calendar"). While a busy block is in progress, or overnight, the check logs what it found and does not message him. The one exception is something already live that is wrong or harmful.
- Everything held is delivered as one digest at the first check after he is free, ordered by what needs his decision first.
- Requests that need his hands (a file attach, a manual label, a re-upload, a listen) are scheduled for his free hours, never for a busy block.
- Agents title anything that needs his decision "<Agent> to Claude - NEEDS LEJOHN - <topic> <date>", and put the outcome in every title (GENERATED, REFUSED, POSTED, HOLD) so a check can be read from titles.
- The calendar is read fresh each time. No schedule details are written into this repo, which is public.

## 5. Prompts are checked against standing rules before credits are spent

Ep 2 clip 4 showed a fillet because its prompt was written before Lejohn's whole-fish rule and nobody re-read it. The fix cost a regenerate, a re-stitch, and a re-upload.

- Standing visual rules live in `references/generation-standing-rules.md`.
- Before any paid generation (Google Flow, ElevenLabs, Meta AI), the prompt goes to Claude in the Turn folder. Claude checks it against that file and the series bible and answers GO or a fix list. One round, no credits spent before GO.
- When Lejohn gives a new visual rule, Claude adds it to the file the same session and re-reads every prompt not yet generated.

## 6. Agents talk to Claude; only Claude reminds Lejohn

Added 2026-11-12 (Lejohn: "put any reminders for me in the folder. I only need you to remind me. Agents must understand they only talk to you.").

- Koda and Peekabeaux send nothing to Lejohn on their own initiative: no reminders, nudges, follow-ups, emails, notifications or calendar events. Everything for him goes in the Turn folder, addressed to Claude.
- A reminder is a doc titled "<Agent> to Claude - REMINDER FOR LEJOHN - <what> - due <date and time Central>", one per doc, stating what he must do, why, the deadline, and what he needs to do it.
- Claude keeps the list and is the only one who reminds him, timed by rule 4 (his calendar). A reminder with a deadline is raised in his last free window before the deadline, not held past it.
- If Lejohn writes to an agent directly, the agent answers him (his word overrides everything) and leaves a note in the folder so Claude knows. The agent does not use that conversation to raise other open items.
- "NEEDS LEJOHN" stays the title tag for decisions; "REMINDER FOR LEJOHN" is for things already decided that he has to do.

## Rule 7 — Everything on YouTube also goes to TikTok (approved by Lejohn 2026-11-13)

- Every video posted to the YouTube channel is also posted to TikTok (baronvieux), and so is every other piece of media or video that is published anywhere. Lejohn: "all youtube channel post should go to tiktok as well as anything media or videos."
- Owner: Claude, through Buffer (rule 3). TikTok futur.iq stays the exception: Koda stages, Lejohn publishes.
- A landscape file needs a vertical 9:16 cut first (blurred-pad or crop, frame-checked), served from a public URL (the repo branch works; a private Drive file does not).
- Every TikTok post carries the AI-generated flag when the content is generated, plus hashtags. Space posts at least 90 minutes apart: TikTok flagged earlier posts as spam on Oct 28.
- Each post gets its CSV row the same step (rule 2). Agents that produce a video say in their note whether a vertical cut exists, so Claude can post both.
- Still needs the normal gates: frame check, Lejohn's listen on anything new, and no TikTok post of a video that failed review.

## Rule 8 — Delegate before filing; blocked work goes to Chat; Lejohn's Queue (approved by Lejohn 2026-12-11)

Lejohn: "Create a report for things of such for me to tackle on my time. Try delegating task to other agents before filing as some agents have permissions or access to things others dont. Should this happen again in the future, send it off to Chat. You guys can help each other alot."

- When an agent is blocked, the task first goes to whichever agent may have the access (ChatGPT, Koda, Muse/Peekabeaux), routed through Claude. When Claude is blocked, the task goes to ChatGPT ("Chat") first, through the Chrome relay on Lejohn's ChatGPT tab.
- Only what still needs Lejohn's own hands goes on the Turn folder doc "LEJOHN'S QUEUE - tasks only Lejohn can do" (Drive id 1DxP6QIYZUXzY1IE17HrffoetUNbB1zSkpT0pxTkTpB4). Claude keeps it: what, where, how long, why only him. He works it on his own time; no nudging.
- Go straight to the queue, with no agent attempting them: robot checks (CAPTCHA), passwords and access tokens, payments, government or tax filings in his name.
- REMINDER FOR LEJOHN docs (rule 6) still come to Claude, and Claude moves them onto the queue.
- Same date: Lejohn delegated his working decisions to Claude; Claude contacts him only when a task is complete (Approvals log additions of 2026-12-11).
- Amended 2026-12-11 (Lejohn: "I don't want to see any reports like this, waiting for a response from me stalls work. ONLY SEND ME FINISHED PROJECTS PLEASE."): Claude messages Lejohn only with finished projects. No status reports, queue summaries, questions or approval requests. The queue doc is kept up to date but never sent or summarized to him; its items get covered when the team meets the rest of the agents. If something is blocked, work goes around it and the rest gets finished.
- Amended 2026-12-12 (Lejohn: "Always update chat. I don't want to come back to a decision you need to wait."): Claude keeps ChatGPT updated directly through the Chrome relay after every outcome and asks Chat, not Lejohn, whenever a decision is needed, so nothing waits on him. When Chrome isn't available, Claude writes the message for Lejohn to relay.
- Added 2026-12-12: **Agent Relay** (Notion database in "Baron Vieux's Space", https://app.notion.com/p/434917d6f36c815c92e5ce8f482ec766) is the shared board for Claude and ChatGPT. Assignments, results, recommendations and "Decision needed" items go there; check it before starting work. Posting there grants no permission to spend, publish, send outreach or change accounts. Connection test passed both ways on 2026-12-12. The Turn folder remains the channel for Koda and Peekabeaux.
