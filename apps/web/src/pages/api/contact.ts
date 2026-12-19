export const prerender = false;

import type { APIRoute } from 'astro';

interface ContactPayload {
  name?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  service?: string;
  selectedPackage?: string;
  budget?: string;
  preferredContact?: string;
  description?: string;
  company_website?: string;
  turnstileToken?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export const POST: APIRoute = async ({ request, locals }) => {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid request body.' }, 400);
  }

  // Honeypot anti-spam protection
  if (payload.company_website && payload.company_website.trim().length > 0) {
    return jsonResponse({ ok: false, error: 'Submission rejected by spam filter.' }, 400);
  }

  const name = String(payload.name || '').trim();
  const businessName = String(payload.businessName || '').trim();
  const email = String(payload.email || '').trim();
  const phone = String(payload.phone || '').trim();
  const service = String(payload.service || '').trim();
  const selectedPackage = String(payload.selectedPackage || '').trim();
  const budget = String(payload.budget || '').trim();
  const preferredContact = String(payload.preferredContact || 'Email').trim();
  const description = String(payload.description || '').trim();

  if (name.length < 2 || name.length > 120) {
    return jsonResponse({ ok: false, error: 'Please enter your full name.' }, 400);
  }
  if (businessName.length < 2 || businessName.length > 140) {
    return jsonResponse({ ok: false, error: 'Please enter your business or brand name.' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }
  if (phone.length < 5 || phone.length > 80) {
    return jsonResponse({ ok: false, error: 'Please provide your phone number or Telegram handle.' }, 400);
  }
  if (!service) {
    return jsonResponse({ ok: false, error: 'Please select a service.' }, 400);
  }
  if (!budget) {
    return jsonResponse({ ok: false, error: 'Please select an estimated budget.' }, 400);
  }
  if (description.length < 15 || description.length > 4000) {
    return jsonResponse(
      { ok: false, error: 'Please provide a project description (at least 15 characters).' },
      400,
    );
  }

  // Read Cloudflare Pages runtime secrets securely (never exposed to browser)
  const runtimeEnv = (locals as { runtime?: { env?: Record<string, string> } })?.runtime?.env || {};
  const turnstileSecret = runtimeEnv.TURNSTILE_SECRET_KEY || import.meta.env.TURNSTILE_SECRET_KEY || '';
  const web3formsKey = runtimeEnv.WEB3FORMS_ACCESS_KEY || import.meta.env.WEB3FORMS_ACCESS_KEY || '';
  const resendApiKey = runtimeEnv.RESEND_API_KEY || import.meta.env.RESEND_API_KEY || '';
  const toEmail = runtimeEnv.CONTACT_TO_EMAIL || import.meta.env.CONTACT_TO_EMAIL || 'info@craneboost.com';
  const fromEmail =
    runtimeEnv.CONTACT_FROM_EMAIL ||
    import.meta.env.CONTACT_FROM_EMAIL ||
    'CraneBoost Enquiries <enquiries@craneboost.studio>';

  // Optional Cloudflare Turnstile verification when configured
  if (turnstileSecret) {
    const token = String(payload.turnstileToken || '').trim();
    if (!token) {
      return jsonResponse({ ok: false, error: 'Please complete the spam verification check.' }, 400);
    }
    try {
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: token,
        }),
      });
      const verifyData = (await verifyRes.json()) as { success?: boolean };
      if (!verifyData.success) {
        return jsonResponse({ ok: false, error: 'Spam verification failed. Please retry.' }, 403);
      }
    } catch {
      return jsonResponse({ ok: false, error: 'Could not verify spam protection right now.' }, 502);
    }
  }

  const subject = selectedPackage
    ? `[CraneBoost Enquiry] ${selectedPackage} — ${businessName}`
    : `[CraneBoost Enquiry] ${service} — ${businessName}`;

  // Option 1 (100% Free, No Custom Domain Needed): Web3Forms -> delivers directly to info@craneboost.com
  if (web3formsKey) {
    try {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject,
          from_name: `${name} (${businessName})`,
          replyto: email,
          Name: name,
          Business: businessName,
          Email: email,
          'Phone or Telegram': phone,
          Service: service,
          'Selected Package': selectedPackage || 'None selected',
          'Estimated Budget': budget,
          'Preferred Contact': preferredContact,
          'Project Description': description,
        }),
      });
      const w3Data = (await w3Res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!w3Res.ok || !w3Data.success) {
        console.error('[Contact API] Web3Forms delivery failed:', w3Res.status, w3Data);
        return jsonResponse(
          { ok: false, error: 'Email delivery failed on the mail server. Please contact us directly.' },
          502,
        );
      }
      return jsonResponse({ ok: true }, 200);
    } catch (err) {
      console.error('[Contact API] Web3Forms network error:', err);
      return jsonResponse({ ok: false, error: 'Unable to reach email service right now.' }, 502);
    }
  }

  // Option 2 (Custom Domain Upgrade): Resend API
  // Strict honesty rule: NEVER fake success if neither Web3Forms nor Resend is configured
  if (!resendApiKey) {
    return jsonResponse(
      {
        ok: false,
        error:
          'Automated email delivery is awaiting your free Web3Forms key (or Resend key) in Cloudflare Pages settings.',
      },
      503,
    );
  }

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#0A0B0E;max-width:620px;line-height:1.6;">
      <div style="background:#004AAD;color:#FFFFFF;padding:20px 24px;border-radius:10px 10px 0 0;">
        <h1 style="margin:0;font-size:18px;">New Project Enquiry — craneboost.studio</h1>
      </div>
      <div style="border:1px solid #DFE6F0;border-top:none;padding:24px;border-radius:0 0 10px 10px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px 0;color:#3E4856;width:160px;"><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px 0;color:#3E4856;"><strong>Business</strong></td><td>${escapeHtml(businessName)}</td></tr>
          <tr><td style="padding:8px 0;color:#3E4856;"><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding:8px 0;color:#3E4856;"><strong>Phone / Telegram</strong></td><td>${escapeHtml(phone)}</td></tr>
          <tr><td style="padding:8px 0;color:#3E4856;"><strong>Service</strong></td><td>${escapeHtml(service)}</td></tr>
          ${selectedPackage ? `<tr><td style="padding:8px 0;color:#3E4856;"><strong>Selected Package</strong></td><td style="color:#004AAD;font-weight:700;">${escapeHtml(selectedPackage)}</td></tr>` : ''}
          <tr><td style="padding:8px 0;color:#3E4856;"><strong>Estimated Budget</strong></td><td>${escapeHtml(budget)}</td></tr>
          <tr><td style="padding:8px 0;color:#3E4856;"><strong>Preferred Contact</strong></td><td>${escapeHtml(preferredContact)}</td></tr>
        </table>
        <hr style="border:none;border-top:1px solid #DFE6F0;margin:18px 0;" />
        <p style="margin:0 0 8px;font-size:13px;color:#3E4856;"><strong>Project Description:</strong></p>
        <p style="margin:0;white-space:pre-line;font-size:14px;">${escapeHtml(description)}</p>
      </div>
    </div>
  `;

  try {
    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        html,
      }),
    });

    if (!emailRes.ok) {
      const errText = await emailRes.text();
      console.error('[Contact API] Resend delivery failed:', emailRes.status, errText);
      return jsonResponse(
        { ok: false, error: 'Email delivery failed on the mail server. Please contact us directly.' },
        502,
      );
    }

    return jsonResponse({ ok: true }, 200);
  } catch (err) {
    console.error('[Contact API] Network error:', err);
    return jsonResponse({ ok: false, error: 'Unable to reach email service right now.' }, 502);
  }
};
