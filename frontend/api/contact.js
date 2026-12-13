/**
 * Vercel Serverless Function: POST /api/contact
 *
 * Mirrors the validation and Resend email delivery of `backend/app/routes/contact.py`
 * so the Contact form works out-of-the-box when `frontend/` is deployed on Vercel.
 *
 * Required Vercel Environment Variable:
 *   RESEND_API_KEY=re_...
 * Optional Vercel Environment Variables:
 *   CONTACT_TO_EMAIL=pusuluribipin@gmail.com
 *   RESEND_FROM_EMAIL=Bipin.dev Portfolio <onboarding@resend.dev>
 */

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const PLACEHOLDER_PREFIXES = ['your_', 'replace_', 'example', 'changeme'];

function isUsableKey(apiKey = '') {
  const cleaned = String(apiKey).trim();
  if (!cleaned) return false;
  const lowered = cleaned.toLowerCase();
  return !PLACEHOLDER_PREFIXES.some((prefix) => lowered.startsWith(prefix));
}

function escapeHtml(text = '') {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function validateContactPayload(rawBody) {
  const body = rawBody && typeof rawBody === 'object' ? rawBody : {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return { error: 'Please enter your name (between 2 and 100 characters).' };
  }
  if (email.length < 5 || email.length > 150 || !EMAIL_REGEX.test(email)) {
    return { error: 'Please provide a valid email address.' };
  }
  if (subject.length < 3 || subject.length > 150) {
    return { error: 'Please enter a subject (between 3 and 150 characters).' };
  }
  if (message.length < 10 || message.length > 2000) {
    return { error: 'Message must be between 10 and 2000 characters.' };
  }

  return { data: { name, email, subject, message } };
}

function buildHtmlEmail({ name, email, subject, message }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replaceAll('\n', '<br />');

  return (
    '<div style="font-family: Arial, sans-serif; color: #0f172a; line-height: 1.6; max-width: 600px;">' +
    '<h2 style="color: #2563eb; margin-bottom: 12px;">New Message from Bipin.dev Portfolio</h2>' +
    '<table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">' +
    `<tr><td style="padding: 6px 0; font-weight: bold; width: 90px;">From:</td><td>${safeName}</td></tr>` +
    `<tr><td style="padding: 6px 0; font-weight: bold;">Email:</td><td><a href="mailto:${safeEmail}">${safeEmail}</a></td></tr>` +
    `<tr><td style="padding: 6px 0; font-weight: bold;">Subject:</td><td>${safeSubject}</td></tr>` +
    '</table>' +
    '<div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px;">' +
    `<p style="margin: 0;">${safeMessage}</p>` +
    '</div>' +
    '<p style="margin-top: 16px; font-size: 12px; color: #64748b;">' +
    'Tip: Click Reply in your inbox to respond directly to the sender.' +
    '</p>' +
    '</div>'
  );
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ detail: 'Method not allowed. Use POST.' });
  }

  let parsedBody = req.body;
  if (typeof parsedBody === 'string') {
    try {
      parsedBody = JSON.parse(parsedBody);
    } catch {
      return res.status(400).json({ detail: 'Invalid JSON request body.' });
    }
  }

  const { data, error } = validateContactPayload(parsedBody);
  if (error) {
    return res.status(422).json({ detail: error });
  }

  const apiKey = process.env.RESEND_API_KEY || '';
  if (!isUsableKey(apiKey)) {
    return res.status(503).json({
      detail:
        'Email service is not configured on Vercel. Add RESEND_API_KEY in Vercel Project Settings -> Environment Variables and redeploy.',
    });
  }

  const fromEmail = (
    process.env.RESEND_FROM_EMAIL ||
    'Bipin.dev Portfolio <onboarding@resend.dev>'
  ).trim();
  const toEmail = (
    process.env.CONTACT_TO_EMAIL || 'pusuluribipin@gmail.com'
  ).trim();

  const plainText =
    'New message from Bipin.dev Portfolio\n\n' +
    `From: ${data.name} <${data.email}>\n` +
    `Subject: ${data.subject}\n\n` +
    `Message:\n${data.message}\n`;

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey.trim()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject: `[Bipin.dev] ${data.subject}`,
        html: buildHtmlEmail(data),
        text: plainText,
      }),
      signal: AbortSignal.timeout(15000),
    });

    const result = await response.json().catch(() => null);
    if (!response.ok) {
      const providerMsg = result?.message ? ` (${result.message})` : '';
      return res.status(502).json({
        detail: `Email provider rejected the request with status ${response.status}${providerMsg}.`,
      });
    }

    return res.status(200).json({
      status: 'sent',
      message: `Thank you, ${data.name}! Your message regarding '${data.subject}' has been sent directly to Bipin's inbox.`,
    });
  } catch (err) {
    if (err?.name === 'TimeoutError' || err?.name === 'AbortError') {
      return res.status(502).json({
        detail: 'Email service timed out. Please try again in a moment.',
      });
    }
    return res.status(502).json({
      detail: 'Unable to reach the email delivery service.',
    });
  }
}
