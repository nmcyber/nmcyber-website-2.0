import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { verifyUnsubscribeSignature } from '@/app/emails/newsletter-unsubscribe';

/**
 * GET & POST /api/newsletter/unsubscribe
 *
 * Unsubscribes a contact in Resend after verifying the HMAC-SHA256 signature.
 *
 * Query params: `?email=<address>&sig=<hmac-hex>`
 *
 * Methods:
 * - `GET`  — User-facing link click; returns an HTML confirmation page.
 * - `POST` — RFC 8058 one-click unsubscribe (Gmail/Yahoo native button);
 *            returns a blank `200 OK` on success.
 *
 * Required env vars:
 * - `RESEND_API_KEY` — Authenticates with Resend Contacts API (and serves as
 *   fallback signing secret if `UNSUBSCRIBE_SECRET` is unset).
 */

async function processUnsubscribe(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email')?.trim().toLowerCase();
  const sig = searchParams.get('sig');

  if (!email || !sig || !verifyUnsubscribeSignature(email, sig)) {
    return { ok: false as const, status: 400, message: 'Invalid or expired unsubscribe link.' };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false as const, status: 500, message: 'Service not configured.' };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.contacts.update({
    email,
    unsubscribed: true,
  });

  if (error) {
    console.error('Resend unsubscribe failed:', error);
    return {
      ok: false as const,
      status: 502,
      message: 'Could not process unsubscribe right now. Please try again.',
    };
  }

  return { ok: true as const, status: 200, message: 'You have been unsubscribed.' };
}

export async function GET(request: Request) {
  const result = await processUnsubscribe(request);

  const html = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>NMCYBER — Unsubscribe</title>
  </head>
  <body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#020617;color:#e2e8f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;padding:24px;">
    <main style="max-width:440px;width:100%;background:#0b1224;border:1px solid rgba(34,211,238,0.25);border-radius:16px;padding:32px;text-align:center;">
      <p style="margin:0 0 16px;font-size:22px;font-weight:800;color:#fff;">
        NM<span style="color:#22d3ee;">CYBER</span>
      </p>
      <h1 style="margin:0 0 10px;font-size:20px;color:#ecfeff;">
        ${result.ok ? 'You’ve been unsubscribed' : 'Unable to unsubscribe'}
      </h1>
      <p style="margin:0 0 24px;font-size:14px;line-height:1.6;color:#94a3b8;">
        ${
          result.ok ? 'You will no longer receive newsletter updates from NMCYBER.' : result.message
        }
      </p>
      <a href="/" style="display:inline-block;padding:10px 20px;border-radius:10px;background:#0891b2;color:#fff;text-decoration:none;font-size:14px;font-weight:600;">
        Back to NMCYBER
      </a>
    </main>
  </body>
</html>`.trim();

  return new NextResponse(html, {
    status: result.status,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

// Supports RFC 8058 one-click unsubscribe (Gmail / Apple Mail top button)
export async function POST(request: Request) {
  const result = await processUnsubscribe(request);
  return new NextResponse(null, { status: result.ok ? 200 : result.status });
}
