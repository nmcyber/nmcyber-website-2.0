import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { getContactEnquiryEmail } from '@/app/emails/contact-enquiry';
import { isTurnstileToken, verifyTurnstile } from '@/lib/turnstile';
import { COMPANY_INFO, CONTACT_FORM } from '@/utils/constants';
import { type Enquiry, validateEnquiryField } from '@/utils/contact-enquiry';

const INVALID_ENQUIRY = 'Please check your enquiry details.';

type EnquiryValues = ReadonlyMap<keyof Enquiry, string>;

type ContactSubmission = { enquiry: EnquiryValues; token: string } | { error: string };

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);

  const submission = parseContactSubmission(body);
  if ('error' in submission) {
    return NextResponse.json({ error: submission.error }, { status: 400 });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  const resendApiKey = process.env.RESEND_API_KEY;
  const sender = process.env.RESEND_FROM_EMAIL?.trim();

  if (!turnstileSecret || !resendApiKey || !sender) {
    console.error('Contact email or verification configuration is missing.');

    return NextResponse.json({ error: CONTACT_FORM.sendError }, { status: 503 });
  }

  try {
    const verification = await verifyTurnstile(submission.token, turnstileSecret, 'contact');

    if (verification === 'unavailable') {
      return NextResponse.json({ error: CONTACT_FORM.sendError }, { status: 502 });
    }
    if (verification === 'rejected') {
      return NextResponse.json(
        { error: 'Verification failed. Please try again.' },
        { status: 403 }
      );
    }

    const accepted = await sendEnquiryEmail(submission.enquiry, resendApiKey, sender);

    if (!accepted) {
      return NextResponse.json({ error: CONTACT_FORM.sendError }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    console.error('Contact enquiry delivery failed.');

    return NextResponse.json({ error: CONTACT_FORM.sendError }, { status: 502 });
  }
}

function parseContactSubmission(body: unknown): ContactSubmission {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: INVALID_ENQUIRY };
  }

  const input = body as Record<string, unknown>;
  const enquiry = new Map<keyof Enquiry, string>();

  for (const field of CONTACT_FORM.fields) {
    const value = Object.hasOwn(input, field.name) ? input[field.name] : '';
    if (typeof value !== 'string') return { error: INVALID_ENQUIRY };

    const validation = validateEnquiryField(field, value);
    if (validation !== true) return { error: validation };

    enquiry.set(field.name, value.trim());
  }

  const { token } = input;
  if (!isTurnstileToken(token)) {
    return { error: 'Please complete the human verification check.' };
  }

  return { enquiry, token };
}

async function sendEnquiryEmail(enquiry: EnquiryValues, apiKey: string, from: string) {
  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from,
    to: COMPANY_INFO.email,
    // Let the team reply directly to the visitor from their inbox.
    replyTo: enquiry.get('email'),
    ...getContactEnquiryEmail(enquiry),
  });

  if (error) {
    console.error('Resend did not accept the contact enquiry:', error.name, error.message);
    return false;
  }

  return Boolean(data?.id);
}
