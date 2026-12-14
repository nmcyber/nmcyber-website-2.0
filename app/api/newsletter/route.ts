import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { buildUnsubscribeUrl } from '@/app/emails/newsletter-unsubscribe';
import { getNewsletterWelcomeEmail } from '@/app/emails/newsletter-welcome';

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

    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: turnstileSecret,
        response: token,
      }),
    });

    const verifyData = (await verifyRes.json()) as {
      success: boolean;
      'error-codes'?: string[];
    };

    if (!verifyRes.ok || !verifyData.success) {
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

    const resend = new Resend(apiKey);

    // 1. Check if already subscribed to avoid sending duplicate welcome emails
    const { data: existing } = await resend.contacts.get({ email });
    const alreadySubscribed = Boolean(existing && !existing.unsubscribed);

    if (!alreadySubscribed) {
      // 2. Save or re-subscribe contact in Resend
      const { error: contactError } = await resend.contacts.create({
        email,
        unsubscribed: false,
      });

      if (contactError) {
        console.error('Resend contact creation failed:', contactError);
        return NextResponse.json(
          { error: 'Could not subscribe right now. Please try again.' },
          { status: 502 }
        );
      }

      // 3. Send welcome email (logged on failure without failing the signup)
      const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();

      if (!fromEmail) {
        console.warn(
          'Missing RESEND_FROM_EMAIL (a verified domain sender is required for public recipients). Skipping welcome email.'
        );
      } else {
        const origin = new URL(request.url).origin;
        const unsubscribeUrl = buildUnsubscribeUrl(email, origin);
        const welcomeEmail = getNewsletterWelcomeEmail(unsubscribeUrl);

        const { error: emailError } = await resend.emails.send({
          from: fromEmail,
          to: email,
          replyTo: 'info@nmcyber.com.au',
          subject: welcomeEmail.subject,
          text: welcomeEmail.text,
          html: welcomeEmail.html,
          headers: welcomeEmail.headers,
        });

        if (emailError) {
          console.error('Welcome email failed (contact was still saved):', emailError);
        }
      }
    }

    return NextResponse.json({ success: true, message: 'You are subscribed!' }, { status: 200 });
  } catch (err) {
    console.error('Unexpected error in /api/newsletter:', err);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
