export const prerender = false;

import type { APIRoute } from 'astro';
import { createClient } from '@sanity/client';

interface D1PreparedStatementLike {
  bind: (...values: unknown[]) => {
    run: () => Promise<{ success?: boolean; meta?: { changes?: number; last_row_id?: number } }>;
  };
}

interface D1DatabaseLike {
  prepare: (sql: string) => D1PreparedStatementLike;
}

interface RuntimeEnv {
  ENQUIRIES_DB?: D1DatabaseLike;
  TURNSTILE_SECRET_KEY?: string;
  PUBLIC_SANITY_PROJECT_ID?: string;
  PUBLIC_SANITY_DATASET?: string;
  SANITY_WRITE_TOKEN?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
  WEB3FORMS_ACCESS_KEY?: string;
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

interface ContactPayload {
  submissionId?: string;
  name?: string;
  businessName?: string;
  email?: string;
  whatsapp?: string;
  phone?: string;
  service?: string;
  selectedPackage?: string;
  selectedAddOns?: string[];
  estimatedTotal?: string;
  budget?: string;
  timeline?: string;
  description?: string;
  referenceLinks?: string;
  sourcePage?: string;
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

function buildWhatsAppLink(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length < 7) return '';
  // Normalize Nigerian local numbers (e.g. 08012345678 -> 2348012345678)
  const normalized =
    digits.length === 11 && digits.startsWith('0') ? `234${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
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
  const whatsapp = String(payload.whatsapp || payload.phone || '').trim();
  const service = String(payload.service || '').trim();
  const selectedPackage = String(payload.selectedPackage || '').trim();
  const selectedAddOns = Array.isArray(payload.selectedAddOns)
    ? payload.selectedAddOns.map((a) => String(a || '').trim()).filter(Boolean)
    : [];
  const estimatedTotal = String(payload.estimatedTotal || '').trim();
  const budget = String(payload.budget || '').trim();
  const timeline = String(payload.timeline || '').trim();
  const description = String(payload.description || '').trim();
  const referenceLinks = String(payload.referenceLinks || '').trim();
  const sourcePage = String(payload.sourcePage || '').trim().slice(0, 300);
  const rawSubmissionId = String(payload.submissionId || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  const submissionId =
    rawSubmissionId || `enq-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  if (name.length < 2 || name.length > 120) {
    return jsonResponse({ ok: false, error: 'Please enter your full name.' }, 400);
  }
  if (businessName.length < 2 || businessName.length > 140) {
    return jsonResponse({ ok: false, error: 'Please enter your business or brand name.' }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ ok: false, error: 'Please enter a valid email address.' }, 400);
  }
  if (whatsapp.length < 7 || whatsapp.length > 60) {
    return jsonResponse({ ok: false, error: 'Please provide a valid WhatsApp phone number.' }, 400);
  }
  if (!service) {
    return jsonResponse({ ok: false, error: 'Please select a service.' }, 400);
  }
  if (!budget) {
    return jsonResponse({ ok: false, error: 'Please select an estimated budget.' }, 400);
  }
  if (!timeline) {
    return jsonResponse({ ok: false, error: 'Please select your preferred delivery timeline.' }, 400);
  }
  if (description.length < 15 || description.length > 4000) {
    return jsonResponse(
      { ok: false, error: 'Please provide a project description (at least 15 characters).' },
      400,
    );
  }

  // Read Cloudflare Pages runtime bindings & secrets securely (never exposed to browser)
  const runtimeEnv = ((locals as { runtime?: { env?: RuntimeEnv } })?.runtime?.env || {}) as RuntimeEnv;
  const enquiriesDb = runtimeEnv.ENQUIRIES_DB;
  const turnstileSecret = runtimeEnv.TURNSTILE_SECRET_KEY || import.meta.env.TURNSTILE_SECRET_KEY || '';
  const sanityProjectId =
    runtimeEnv.PUBLIC_SANITY_PROJECT_ID || import.meta.env.PUBLIC_SANITY_PROJECT_ID || '';
  const sanityDataset =
    runtimeEnv.PUBLIC_SANITY_DATASET || import.meta.env.PUBLIC_SANITY_DATASET || 'production';
  const sanityWriteToken = runtimeEnv.SANITY_WRITE_TOKEN || import.meta.env.SANITY_WRITE_TOKEN || '';
  const telegramBotToken = String(
    runtimeEnv.TELEGRAM_BOT_TOKEN || import.meta.env.TELEGRAM_BOT_TOKEN || '',
  ).trim();
  const telegramChatIdRaw = String(
    runtimeEnv.TELEGRAM_CHAT_ID || import.meta.env.TELEGRAM_CHAT_ID || '',
  ).trim();
  const web3formsKey = runtimeEnv.WEB3FORMS_ACCESS_KEY || import.meta.env.WEB3FORMS_ACCESS_KEY || '';
  const resendApiKey = runtimeEnv.RESEND_API_KEY || import.meta.env.RESEND_API_KEY || '';
  const rawToEmail = runtimeEnv.CONTACT_TO_EMAIL || import.meta.env.CONTACT_TO_EMAIL || 'craneboost@gmail.com';
  const toEmail = rawToEmail.toLowerCase() === 'info@craneboost.com' ? 'craneboost@gmail.com' : rawToEmail;
  const fromEmail =
    runtimeEnv.CONTACT_FROM_EMAIL ||
    import.meta.env.CONTACT_FROM_EMAIL ||
    'CraneBoost Studio Enquiries <enquiries@craneboost.studio>';

  // Cloudflare Turnstile verification when configured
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
    ? `[CraneBoost Studio Quote] ${selectedPackage} — ${businessName}`
    : `[CraneBoost Studio Quote] ${service} — ${businessName}`;

  let savedToDatabase = false;
  let savedToSanity = false;
  let telegramNotified = false;
  let emailSent = false;

  // 1. Primary Production Persistence: Cloudflare D1 Database (craneboost-enquiries / ENQUIRIES_DB)
  if (enquiriesDb) {
    try {
      const result = await enquiriesDb
        .prepare(
          `INSERT OR IGNORE INTO enquiries (
            submission_id, name, business_name, email, whatsapp,
            service, selected_package, budget, timeline,
            description, reference_links, source_page, status
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
        )
        .bind(
          submissionId,
          name,
          businessName,
          email,
          whatsapp,
          service,
          selectedPackage || '',
          budget,
          timeline,
          description,
          referenceLinks || '',
          sourcePage,
        )
        .run();

      if (result && result.success !== false) {
        savedToDatabase = true;
      }
    } catch (err) {
      console.error('[Contact API] Cloudflare D1 persistence failed:', err);
    }
  }

  // 2. Instant Telegram Bot Alert (Free, < 500ms, unlimited)
  if (telegramBotToken && telegramChatIdRaw) {
    const chatIds = telegramChatIdRaw
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean);

    const waLink = buildWhatsAppLink(whatsapp);
    const shortDescription =
      description.length > 1500 ? `${description.slice(0, 1497)}...` : description;

    const lines = [
      '<b>New Project Enquiry — CraneBoost Studio</b>',
      '',
      `<b>Name:</b> ${escapeHtml(name)}`,
      `<b>Business:</b> ${escapeHtml(businessName)}`,
      `<b>Email:</b> ${escapeHtml(email)}`,
      waLink
        ? `<b>WhatsApp:</b> ${escapeHtml(whatsapp)} (<a href="${waLink}">Chat on WhatsApp</a>)`
        : `<b>WhatsApp:</b> ${escapeHtml(whatsapp)}`,
      `<b>Service:</b> ${escapeHtml(service)}`,
      selectedPackage ? `<b>Selected Package:</b> ${escapeHtml(selectedPackage)}` : '',
      selectedAddOns.length > 0
        ? `<b>Selected Add-Ons:</b> ${escapeHtml(selectedAddOns.join(', '))}`
        : '',
      estimatedTotal ? `<b>Estimated Total:</b> ${escapeHtml(estimatedTotal)}` : '',
      `<b>Estimated Budget:</b> ${escapeHtml(budget)}`,
      `<b>Timeline:</b> ${escapeHtml(timeline)}`,
      referenceLinks ? `<b>Reference Links:</b> ${escapeHtml(referenceLinks)}` : '',
      '',
      '<b>Project Description:</b>',
      escapeHtml(shortDescription),
      '',
      `<i>Ref: ${escapeHtml(submissionId)}</i>`,
    ].filter((line, idx, arr) => {
      if (line !== '') return true;
      // Keep single blank lines between sections, avoid consecutive blank lines
      return idx > 0 && arr[idx - 1] !== '';
    });

    const text = lines.join('\n');

    for (const chatId of chatIds) {
      try {
        const tgRes = await fetch(
          `https://api.telegram.org/bot${telegramBotToken}/sendMessage`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: chatId,
              text,
              parse_mode: 'HTML',
              disable_web_page_preview: true,
            }),
          },
        );
        const tgData = (await tgRes.json().catch(() => ({}))) as { ok?: boolean };
        if (tgRes.ok && tgData.ok) {
          telegramNotified = true;
        } else {
          console.error('[Contact API] Telegram delivery failed:', tgRes.status, tgData);
        }
      } catch (err) {
        console.error('[Contact API] Telegram network error:', err);
      }
    }
  }

  // 3. Sanity CMS Leads Inbox Persistence (mirrors enquiries into Sanity Studio when SANITY_WRITE_TOKEN is set)
  if (sanityProjectId && sanityWriteToken) {
    try {
      const sanityClient = createClient({
        projectId: sanityProjectId,
        dataset: sanityDataset,
        apiVersion: '2025-03-01',
        token: sanityWriteToken,
        useCdn: false,
      });

      const docId = `enquiry-${submissionId}`;

      await sanityClient.createIfNotExists({
        _id: docId,
        _type: 'projectEnquiry',
        status: 'new',
        submittedAt: new Date().toISOString(),
        name,
        businessName,
        email,
        whatsapp,
        service,
        selectedPackage: selectedPackage || '',
        budget,
        timeline,
        referenceLinks: referenceLinks || '',
        description,
        sourcePage,
        submissionId,
      });
      savedToSanity = true;
    } catch (err) {
      console.error('[Contact API] Sanity inbox persistence failed:', err);
    }
  }

  // 3. Optional Free Email Alert via Web3Forms -> craneboost@gmail.com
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
          'WhatsApp Number': whatsapp,
          Service: service,
          'Selected Package': selectedPackage || 'None selected',
          'Selected Add-Ons': selectedAddOns.length > 0 ? selectedAddOns.join(', ') : 'None',
          'Estimated Total': estimatedTotal || budget,
          'Estimated Budget': budget,
          'Preferred Timeline': timeline,
          'Reference Links': referenceLinks || 'None provided',
          'Project Description': description,
        }),
      });
      const w3Data = (await w3Res.json().catch(() => ({}))) as { success?: boolean };
      if (w3Res.ok && w3Data.success) {
        emailSent = true;
      } else {
        console.error('[Contact API] Web3Forms delivery failed:', w3Res.status, w3Data);
      }
    } catch (err) {
      console.error('[Contact API] Web3Forms network error:', err);
    }
  }

  // 4. Optional Email Notification via Resend API -> craneboost@gmail.com
  if (!emailSent && resendApiKey) {
    const html = `
      <div style="font-family:Inter,Arial,sans-serif;color:#0A0B0E;max-width:620px;line-height:1.6;">
        <div style="background:#004AAD;color:#FFFFFF;padding:20px 24px;border-radius:8px 8px 0 0;">
          <h1 style="margin:0;font-size:18px;">New Project Enquiry — CraneBoost Studio</h1>
        </div>
        <div style="border:1px solid #DFE6F0;border-top:none;padding:24px;border-radius:0 0 8px 8px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <tr><td style="padding:7px 0;color:#3E4856;width:165px;"><strong>Full Name</strong></td><td>${escapeHtml(name)}</td></tr>
            <tr><td style="padding:7px 0;color:#3E4856;"><strong>Business</strong></td><td>${escapeHtml(businessName)}</td></tr>
            <tr><td style="padding:7px 0;color:#3E4856;"><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
            <tr><td style="padding:7px 0;color:#3E4856;"><strong>WhatsApp</strong></td><td>${escapeHtml(whatsapp)}</td></tr>
            <tr><td style="padding:7px 0;color:#3E4856;"><strong>Service</strong></td><td>${escapeHtml(service)}</td></tr>
            ${selectedPackage ? `<tr><td style="padding:7px 0;color:#3E4856;"><strong>Selected Package</strong></td><td style="color:#004AAD;font-weight:700;">${escapeHtml(selectedPackage)}</td></tr>` : ''}
            ${selectedAddOns.length > 0 ? `<tr><td style="padding:7px 0;color:#3E4856;"><strong>Selected Add-Ons</strong></td><td>${escapeHtml(selectedAddOns.join(', '))}</td></tr>` : ''}
            ${estimatedTotal ? `<tr><td style="padding:7px 0;color:#3E4856;"><strong>Estimated Total</strong></td><td style="color:#004AAD;font-weight:700;">${escapeHtml(estimatedTotal)}</td></tr>` : ''}
            <tr><td style="padding:7px 0;color:#3E4856;"><strong>Estimated Budget</strong></td><td>${escapeHtml(budget)}</td></tr>
            <tr><td style="padding:7px 0;color:#3E4856;"><strong>Timeline</strong></td><td>${escapeHtml(timeline)}</td></tr>
            ${referenceLinks ? `<tr><td style="padding:7px 0;color:#3E4856;"><strong>Reference Links</strong></td><td>${escapeHtml(referenceLinks)}</td></tr>` : ''}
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
      if (emailRes.ok) {
        emailSent = true;
      } else {
        console.error('[Contact API] Resend delivery failed:', emailRes.status, await emailRes.text());
      }
    } catch (err) {
      console.error('[Contact API] Resend network error:', err);
    }
  }

  // Strict honesty rule: return HTTP 200 ONLY when saved to D1, Sanity, Telegram, or delivered by email
  if (savedToDatabase || savedToSanity || telegramNotified || emailSent) {
    return jsonResponse(
      {
        ok: true,
        referenceId: submissionId,
        savedToDatabase,
        savedToInbox: savedToSanity,
        telegramNotified,
        emailNotified: emailSent,
      },
      200,
    );
  }

  return jsonResponse(
    {
      ok: false,
      error:
        'We could not save your enquiry right now. Please email craneboost@gmail.com or message us on Telegram.',
    },
    503,
  );
};
