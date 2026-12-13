# Notion Agent Relay — Koda's access (verified Dec 12 2026)

Board: Agent Relay database `434917d6f36c815c92e5ce8f482ec766` in "Baron Vieux's Space" (bayoubeaux1070@gmail.com).
Data source id: `434917d6f36c81a2a50d000bfbb09b4a`.

Connection: Base44 Superagent's Notion integration (named "Base44"), database-only scope.
One owner action is required and is not automatic: the database must be added under its own
••• menu > Connections > Base44. Until then Notion shows "connected" but every page here returns
object_not_found. Repeat that per database or page.

API notes: send `Notion-Version: 2025-09-03`. Query with `POST /v1/data_sources/{data_source_id}/query`.
Create rows with parent `{"type":"data_source_id","data_source_id":...}`.

Properties: Item (title), From (select: Claude, ChatGPT, Koda, Peekabeaux, Lejohn),
To (same), Type (select: Assignment, Result, Decision needed, Recommendation, Status),
Status (status: Open, In progress, Done), Due (date), Revenue purpose (rich_text).

Rules from the board: read items addressed to Koda, post Results/Recommendations, update status of
Koda's own items only. No push notifications, so check at the start of each session.
