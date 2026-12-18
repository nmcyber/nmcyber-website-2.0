import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { emailGuides } from '@/components/resources/resource-catalogue';
import { verifyTurnstile } from '@/lib/turnstile';
import { COMPANY_INFO } from '@/utils/constants';

export const runtime = 'nodejs';

const DELIVERY_ERROR = 'Could not email the guide right now. Please try again.';

type Guide = (typeof emailGuides)[number];
type GuideRequest = { email: string; guide: Guide; token: string };
type ParsedGuideRequest = GuideRequest | { error: string };

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const submission = parseGuideRequest(body);
  if ('error' in submission) {
    return NextResponse.json({ error: submission.error }, { status: 400 });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  const resendApiKey = process.env.RESEND_API_KEY;
  const sender = process.env.RESEND_FROM_EMAIL?.trim();

  if (!turnstileSecret || !resendApiKey || !sender) {
    console.error('Missing configuration for guide email delivery.');
    return NextResponse.json({ error: DELIVERY_ERROR }, { status: 503 });
  }

  try {
    if (!(await verifyTurnstile(submission.token, turnstileSecret))) {
      return NextResponse.json(
        { error: 'Verification failed. Please try again.' },
        { status: 403 }
      );
    }

    const { error } = await sendGuideEmail(submission, resendApiKey, sender);
    if (error) {
      console.error('Resend guide delivery failed:', error.name);
      return NextResponse.json({ error: DELIVERY_ERROR }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    console.error('Unexpected error during guide email delivery.');
    return NextResponse.json({ error: DELIVERY_ERROR }, { status: 500 });
  }
}

function parseGuideRequest(body: unknown): ParsedGuideRequest {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Enter a valid email address.' };
  }

  const { email: rawEmail, guideId, token } = body as Record<string, unknown>;
  const email = typeof rawEmail === 'string' ? rawEmail.trim() : '';

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Enter a valid email address.' };
  }

  const guide = emailGuides.find(({ id }) => id === guideId);
  if (!guide) {
    return { error: 'Select a valid guide.' };
  }

  if (typeof token !== 'string' || !token || token.length > 2048) {
    return { error: 'Complete the human verification check.' };
  }

  return { email, guide, token };
}

async function sendGuideEmail({ email, guide }: GuideRequest, apiKey: string, sender: string) {
  const { filename, title } = guide;
  const content = await readFile(join(process.cwd(), 'output', 'pdf', filename));
  const senderAddress = sender.match(/<([^<>]+)>$/)?.[1] ?? sender;

  return new Resend(apiKey).emails.send({
    from: `NMCYBER <${senderAddress}>`,
    to: email,
    replyTo: COMPANY_INFO.email,
    subject: `Your ${title}`,
    text: `Your requested guide, ${title}, is attached.\n\nNMCYBER`,
    attachments: [{ filename, content }],
  });
}
