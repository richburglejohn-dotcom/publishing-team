// v6 — Kit is out entirely (Lejohn, 2026-12-07: "Kit is out. We are only using mailchimp now.").
// A Formulary signup upserts the contact in the Bayoubeaux1070 Mailchimp audience and applies the
// tag "formulary-blueprint", which is the starting point of Mailchimp Customer Journey 202.
// Both Kit blocks are removed: the founding-path subscriber/tag block and the lead-magnet tag-only
// call. No Kit calls remain anywhere in this function. Entity writes are unchanged.
// NOTE: env is baked at deploy time — redeploy after any secret change.
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  });
}

const FORMULARY_MAILCHIMP_TAG = 'formulary-blueprint'; // Customer Journey starting point

// Mailchimp member id = MD5 hex of the lowercased email address.
async function md5Hex(input: string): Promise<string> {
  const { createHash } = await import('node:crypto');
  return createHash('md5').update(input.trim().toLowerCase()).digest('hex');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS_HEADERS });
  if (req.method !== 'POST') return json({ success: false, error: 'Method not allowed' }, 405);

  // ---- Parse the form (multipart or JSON) ----
  const contentType = req.headers.get('content-type') || '';
  let f: Record<string, string> = {};
  let attachmentName = '';
  try {
    if (contentType.includes('multipart/form-data')) {
      const fd = await req.formData();
      for (const [key, value] of fd.entries()) {
        if (typeof value === 'string') {
          if (key !== 'attachment') f[key] = value;
        } else if (value && typeof value === 'object' && 'name' in value) {
          if (value.name) attachmentName = String(value.name);
        }
      }
    } else {
      const body = await req.json();
      f = typeof body === 'object' && body !== null ? (body as Record<string, string>) : {};
    }
  } catch (e) {
    return json({ success: false, error: 'Could not parse submission' }, 400);
  }
  if (attachmentName) f['attachmentName'] = attachmentName;

  const name = (f['name'] || '').trim();
  const email = (f['email'] || '').trim().toLowerCase();
  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ success: false, error: 'Name and a valid email are required' }, 400);
  }

  const firstName = name.split(/\s+/)[0];
  const path = (f['path'] || '').trim();
  const leadTag = (f['lead_tag'] || f['leadTag'] || '').trim();
  // Lead-magnet submissions go to the checklist funnel, not the founding-application funnel.
  const isLeadMagnet = path === 'Lead Magnet' || /^Lead Magnet/i.test(leadTag);

  const results = {
    savedRecord: false,
    subscriberRecord: false,
    mailchimpContact: false,
    mailchimpTag: false,
    tag: leadTag || FORMULARY_MAILCHIMP_TAG,
  };

  // ---- 1. Save the lead as an entity record (service role — anonymous form submitter) ----
  let base44: ReturnType<typeof createClientFromRequest> | null = null;
  try {
    base44 = createClientFromRequest(req);
    await base44.asServiceRole.entities.FormularyApplication.create({
      name,
      email,
      path,
      bookSummary: f['book_summary'] || '',
      audience: f['audience'] || '',
      publishedBefore: f['published_before'] || '',
      biggestBlocker: f['biggest_blocker'] || '',
      timeline: f['timeline'] || '',
      manuscriptNotes: f['manuscript_notes'] || '',
      website: f['website'] || '',
      heardAbout: f['heard_about'] || '',
      aiDisclosureConsent: (f['ai_disclosure_consent'] || '') === 'yes',
      attachmentName: f['attachmentName'] || '',
      leadTag,
    });
    results.savedRecord = true;

    const existing = await base44.asServiceRole.entities.Subscriber.filter({ email });
    if (existing && existing.length > 0) {
      await base44.asServiceRole.entities.Subscriber.update(existing[0].id, {
        name,
        source: isLeadMagnet ? 'lead-magnet' : 'formulary',
        status: 'subscribed',
      });
    } else {
      await base44.asServiceRole.entities.Subscriber.create({
        name,
        email,
        source: isLeadMagnet ? 'lead-magnet' : 'formulary',
        status: 'subscribed',
        emails_sent: 0,
      });
    }
    results.subscriberRecord = true;
  } catch (e) {
    console.log('Entity write failed:', JSON.stringify(e));
  }

  // ---- 2. Mailchimp (founding path): upsert the contact, then apply the journey tag ----
  // The Mailchimp Customer Journey starts on "tag added: formulary-blueprint", so the tag call is
  // the enrollment. No sequence id is stored here; the journey lives in Mailchimp.
  const MC_KEY = (Deno.env.get('MAILCHIMP_API_KEY') || '').trim();
  const MC_LIST = (Deno.env.get('MAILCHIMP_LIST_ID') || '').trim();
  if (!isLeadMagnet && MC_KEY && MC_LIST) {
    const dc = MC_KEY.split('-').pop(); // key format: <hex>-<dc>
    const mcBase = `https://${dc}.api.mailchimp.com/3.0/lists/${MC_LIST}`;
    const mcHeaders = {
      'Content-Type': 'application/json',
      Authorization: `Basic ${btoa(`koda:${MC_KEY}`)}`,
    };
    // Mailchimp addresses members by the MD5 of the lowercased email.
    const memberHash = await md5Hex(email);
    try {
      const upsert = await fetch(`${mcBase}/members/${memberHash}`, {
        method: 'PUT',
        headers: mcHeaders,
        // status_if_new leaves an existing member's status alone (no re-subscribe of an opt-out).
        body: JSON.stringify({
          email_address: email,
          status_if_new: 'subscribed',
          merge_fields: { FNAME: firstName },
        }),
      });
      results.mailchimpContact = upsert.ok;
      if (!upsert.ok) console.log('Mailchimp upsert failed:', upsert.status, await upsert.text());
    } catch (e) {
      console.log('Mailchimp upsert failed:', String(e));
    }
    try {
      const tagRes = await fetch(`${mcBase}/members/${memberHash}/tags`, {
        method: 'POST',
        headers: mcHeaders,
        body: JSON.stringify({ tags: [{ name: FORMULARY_MAILCHIMP_TAG, status: 'active' }] }),
      });
      results.mailchimpTag = tagRes.ok;
      if (!tagRes.ok) console.log('Mailchimp tag failed:', tagRes.status, await tagRes.text());
    } catch (e) {
      console.log('Mailchimp tag failed:', String(e));
    }
  }

  if (!results.savedRecord && !results.mailchimpContact) {
    return json({ success: false, error: 'Lead could not be stored — please email bayoubeaux1070@gmail.com directly.' }, 500);
  }

  if (!isLeadMagnet && (!results.mailchimpContact || !results.mailchimpTag)) {
    console.log('Mailchimp steps incomplete:', JSON.stringify(results));
  }

  return json({ success: true, ...results });
});
