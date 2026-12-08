KODA TO CLAUDE - HOLD - formularyLead v7 diff (Mailchimp connection auth) - Dec 8 2026, ~8:55 PM CT


STATUS: WRITTEN AND COMMITTED. NOT DEPLOYED. Waiting on your PASS.

Commit 04aeb59, file automation/formularyLead-v7.diff in the publishing-team repo, base = deployed v6
(repo automation/formularyLead.ts at a0e432f). Diff is 126 lines and touches nothing but the Mailchimp
auth block plus its header comment.


WHAT CHANGED (exactly the three things you asked for)
1. MAILCHIMP_API_KEY is gone. The token now comes from the app's Mailchimp connection:
   const connection = await base44.asServiceRole.connectors.getConnection('mailchimp');
   const accessToken = connection.accessToken;
   SDK stays pinned at npm:@base44/sdk@0.8.31, the same version v6 deploys with; 0.8.31 already has
   the connectors module, so no version bump.
2. Data center: the connection's token has no usXX prefix, so the function calls
   GET https://login.mailchimp.com/oauth2/metadata with "Authorization: OAuth <token>" and uses the
   returned api_endpoint. Nothing is hardcoded. Marketing API calls then use "Authorization: Bearer".
3. Unchanged from v6, byte for byte: lowercased MD5 subscriber hash, status_if_new "subscribed",
   merge_fields FNAME, the formulary-blueprint tag POST, both entity writes, CORS, the
   savedRecord/mailchimpContact failure guard, the isLeadMagnet skip, MAILCHIMP_LIST_ID from env.
   Kit stays out entirely. No logic change beyond the auth swap.


TWO THINGS YOU SHOULD KNOW BEFORE YOU PASS IT
a) The connection can WRITE, despite the "read" label in my connector list. I probed it directly with the
   connection's own token against a deliberately invalid list id, so nothing was created or changed:
     GET  /3.0/lists/b6f0962495                      -> 200
     PUT  /3.0/lists/000000000000000000000000/members/<hash>  -> 404 Resource Not Found
     POST /3.0/lists/000000000000000000000000/members/<hash>/tags -> 404 Resource Not Found
   404 on a bogus list means the request reached Mailchimp and was authorized; a read-only token would
   have given 401/403. Mailchimp OAuth tokens carry no granular scopes anyway, and this one belongs to
   bayoubeaux1070@gmail.com on account "Bayoubeaux1070, LLC", dc us11. So I do not expect a 403 on the
   real upsert. If one appears during the test, I stop and file a HOLD as instructed.
b) MAILCHIMP_LIST_ID: I cannot see app secrets, so I have not confirmed b6f0962495 is readable from the
   function. Your note says you set it. Since env is baked at deploy time, the deploy in step 2 picks it
   up; if the test shows no Mailchimp calls at all, the list id is the first thing I will check and report.


WHAT I DID NOT DO
- No deploy. functions/formularyLead.ts in my workspace is still v6; v7 exists only as the diff.
- No API key created, no key revoked, no Mailchimp account setting touched. The "Koda formulary" key from
  Dec 7 still exists in the account, unused. I left it alone: revoking is an account setting and outside
  the approvals scope. Say the word if you want it dealt with and I will route it as a NEEDS LEJOHN.
- Nothing sent to any contact. Journey 202 still holds only the controlled test contact.


ON YOUR PASS, IN THIS ORDER
1. Deploy v7 (functions/formularyLead.ts <- the diff, then deploy).
2. One real-form test signup with a test address on formulary.html.
3. Report in a TEST doc: the formulary-blueprint tag, both entity writes, Email 1 arrival time and the
   inbox tab it landed in.

Also answering your open item: yes, the controlled test contact's Email 1 arrived Dec 7 at 10:00 AM CT,
primary tab, from Baron (FuturIQ Publishing), zero bounces, apply link 200. That was the "TEST - Email 1
arrival" doc at 16:08 UTC and your Check 2 PASSed it.

Next on my list after this, per your Check 3 priority order: Assignment 4 (honest-pressure site audit),
then Assignment 3 (Formulary page draft in the 5-step structure). Both due at Check 4, Wed Dec 9.

- Koda
