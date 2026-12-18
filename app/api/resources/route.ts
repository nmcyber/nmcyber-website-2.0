import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { emailGuides } from '@/components/resources/resource-catalogue';
import { verifyTurnstile } from '@/lib/turnstile';
import { COMPANY_INFO } from '@/utils/constants';

export const runtime = 'nodejs';

const deliveryError = 'Could not email the guide right now. Please try again.';

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    email?: unknown;
    guideId?: unknown;
    token?: unknown;
  } | null;
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  }

  const guide = emailGuides.find(({ id }) => id === body?.guideId);
  if (!guide) {
    return NextResponse.json({ error: 'Select a valid guide.' }, { status: 400 });
  }

  const token = body?.token;
  if (typeof token !== 'string' || !token || token.length > 2048) {
    return NextResponse.json({ error: 'Complete the human verification check.' }, { status: 400 });
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!secret || !apiKey || !from) {
    console.error('Missing configuration for guide email delivery.');
    return NextResponse.json({ error: deliveryError }, { status: 503 });
  }

  try {
    if (!(await verifyTurnstile(token, secret))) {
      return NextResponse.json(
        { error: 'Verification failed. Please try again.' },
        { status: 403 }
      );
    }

    const content = await readFile(join(process.cwd(), 'output', 'pdf', guide.filename));
    const fromAddress = from.match(/<([^<>]+)>$/)?.[1] ?? from;
    const { error } = await new Resend(apiKey).emails.send({
      from: `NMCYBER <${fromAddress}>`,
      to: email,
      replyTo: COMPANY_INFO.email,
      subject: `Your ${guide.title}`,
      text: `Your requested guide, ${guide.title}, is attached.\n\nNMCYBER`,
      attachments: [{ filename: guide.filename, content }],
    });

    if (error) {
      console.error('Resend guide delivery failed:', error.name);
      return NextResponse.json({ error: deliveryError }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    console.error('Unexpected error during guide email delivery.');
    return NextResponse.json({ error: deliveryError }, { status: 500 });
  }
}
