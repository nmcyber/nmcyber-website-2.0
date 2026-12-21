import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { subscribeToNewsletter } from '@/lib/newsletter-subscription';
import { verifyTurnstile } from '@/lib/turnstile';

/**
 * POST /api/newsletter
 *
 * Subscribes a user to the NMCYBER newsletter via Resend Contacts and sends
 * a welcome email with a signed RFC 8058 one-click unsubscribe link.
 *
 * Request body: `{ email: string, token: string }` (Cloudflare Turnstile token)
 *
 * Required env vars:
 * - `TURNSTILE_SECRET_KEY` — Verifies the Turnstile bot-protection token.
 * - `RESEND_API_KEY` — Authenticates with Resend Contacts & Emails API.
 * - `RESEND_FROM_EMAIL` — Verified sender address for the welcome email.
 *
 * Security note: Already-subscribed emails intentionally receive the same
 * 200 success response (without re-sending the welcome email) to prevent
 * email enumeration and inbox spam.
 */

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; token?: string };
    const email = body.email?.trim().toLowerCase();
    const token = body.token;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    if (!token) {
      return NextResponse.json(
        { error: 'Please complete the human verification check.' },
        { status: 400 }
      );
    }

    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    if (!turnstileSecret) {
      console.error('Missing TURNSTILE_SECRET_KEY environment variable.');
      return NextResponse.json(
        { error: 'Verification service is not configured.' },
        { status: 500 }
      );
    }

    // The footer widget doesn't send an action yet, so there is none to check here.
    const verification = await verifyTurnstile(token, turnstileSecret);

    if (verification === 'unavailable') {
      return NextResponse.json(
        { error: 'Could not subscribe right now. Please try again.' },
        { status: 502 }
      );
    }
    if (verification === 'rejected') {
      return NextResponse.json(
        { error: 'Verification failed. Please try again.' },
        { status: 403 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('Missing RESEND_API_KEY environment variable.');
      return NextResponse.json({ error: 'Newsletter service is not configured.' }, { status: 500 });
    }

    const subscription = await subscribeToNewsletter(
      new Resend(apiKey),
      email,
      new URL(request.url).origin,
      process.env.RESEND_FROM_EMAIL?.trim()
    );

    if (subscription === 'failed') {
      return NextResponse.json(
        { error: 'Could not subscribe right now. Please try again.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, message: 'You are subscribed!' }, { status: 200 });
  } catch (err) {
    console.error('Unexpected error in /api/newsletter:', err);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
