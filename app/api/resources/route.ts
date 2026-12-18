import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { getResourceGuideEmail } from '@/app/emails/resource-guide';
import { emailGuides } from '@/components/resources/resource-catalogue';
import { subscribeToNewsletter } from '@/lib/newsletter-subscription';
import { verifyTurnstile } from '@/lib/turnstile';
import { COMPANY_INFO } from '@/utils/constants';

export const runtime = 'nodejs';

const DELIVERY_ERROR = 'Could not email the guide right now. Please try again.';

type Guide = (typeof emailGuides)[number];
type GuideRequest = { email: string; guide: Guide; token: string; optIn: boolean };
type ParsedGuideRequest = GuideRequest | { error: string };

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const submission = parseGuideRequest(body);

  if ('error' in submission) {
    return NextResponse.json({ error: submission.error }, { status: 400 });
  }

  const config = getGuideDeliveryConfig();

  if (!config) {
    console.error('Missing configuration for guide email delivery.');
    return NextResponse.json({ error: DELIVERY_ERROR }, { status: 503 });
  }

  try {
    if (!(await verifyTurnstile(submission.token, config.turnstileSecret))) {
      return NextResponse.json(
        { error: 'Verification failed. Please try again.' },
        { status: 403 }
      );
    }

    const resend = new Resend(config.resendApiKey);
    const sender = `NMCYBER <${extractSenderEmailAddress(config.sender)}>`;

    const newsletterSignup = submission.optIn
      ? subscribeToNewsletter(resend, submission.email, COMPANY_INFO.website, sender)
      : undefined;

    // Keep delivery and signup independent so either can succeed if the other fails.
    const [delivery, signup] = await Promise.allSettled([
      sendGuideEmail(submission, resend, sender),
      newsletterSignup,
    ]);

    const subscription = signup.status === 'fulfilled' ? signup.value : 'failed';

    if (signup.status === 'rejected') {
      console.error('Unexpected error during newsletter signup from a guide request.');
    }

    if (delivery.status === 'rejected') {
      console.error('Unexpected error during guide email delivery.');
      return NextResponse.json({ error: DELIVERY_ERROR, subscription }, { status: 500 });
    }

    if (delivery.value.error) {
      console.error('Resend guide delivery failed:', delivery.value.error.name);
      return NextResponse.json({ error: DELIVERY_ERROR, subscription }, { status: 502 });
    }

    return NextResponse.json({ success: true, subscription });
  } catch {
    console.error('Unexpected error during guide email delivery.');
    return NextResponse.json({ error: DELIVERY_ERROR }, { status: 500 });
  }
}

function parseGuideRequest(body: unknown): ParsedGuideRequest {
  if (!isGuideRequestObject(body)) {
    return { error: 'Enter a valid email address.' };
  }

  const { email: rawEmail, guideId, token, optIn } = body;
  const email = typeof rawEmail === 'string' ? rawEmail.trim() : '';

  if (!isValidRecipientEmail(email)) {
    return { error: 'Enter a valid email address.' };
  }

  const guide = emailGuides.find(({ id }) => id === guideId);
  if (!guide) {
    return { error: 'Select a valid guide.' };
  }

  if (!isAcceptableTurnstileToken(token)) {
    return { error: 'Complete the human verification check.' };
  }

  return { email, guide, token, optIn: optIn === true };
}

function isGuideRequestObject(body: unknown): body is Record<string, unknown> {
  return body !== null && typeof body === 'object' && !Array.isArray(body);
}

function isAcceptableTurnstileToken(token: unknown): token is string {
  return typeof token === 'string' && token.length > 0 && token.length <= 2048;
}

function isValidRecipientEmail(email: string) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getGuideDeliveryConfig() {
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  const resendApiKey = process.env.RESEND_API_KEY;
  const sender = process.env.RESEND_FROM_EMAIL?.trim();
  if (!turnstileSecret || !resendApiKey || !sender) return null;

  return { turnstileSecret, resendApiKey, sender };
}

async function sendGuideEmail({ email, guide }: GuideRequest, resend: Resend, sender: string) {
  const { filename, title } = guide;
  const content = await readFile(join(process.cwd(), 'output', 'pdf', filename));

  return resend.emails.send({
    from: sender,
    to: email,
    replyTo: COMPANY_INFO.email,
    ...getResourceGuideEmail(guide.id, title),
    attachments: [{ filename, content }],
  });
}

function extractSenderEmailAddress(sender: string) {
  return sender.match(/<([^<>]+)>$/)?.[1] ?? sender;
}
