import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { COMPANY_INFO, CONTACT_FORM } from '@/utils/constants';
import { type Enquiry, validateEnquiryField } from '@/utils/contact-enquiry';

const INVALID_ENQUIRY = 'Please check your enquiry details.';
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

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
    const verification = await verifyContactToken(submission.token, turnstileSecret);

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
      console.error('Resend did not accept the contact enquiry.');
      return NextResponse.json({ error: CONTACT_FORM.sendError }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    console.error('Contact enquiry delivery or verification failed.');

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
  if (typeof token !== 'string' || !token.trim() || token.length > 2048) {
    return { error: 'Please complete the human verification check.' };
  }

  return { enquiry, token };
}

async function verifyContactToken(token: string, secret: string) {
  const response = await fetch(TURNSTILE_VERIFY_URL, {
    method: 'POST',
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    console.error('Contact verification service returned an error.', response.status);
    return 'unavailable';
  }

  const result = (await response.json()) as { success?: boolean; action?: string };
  return result.success === true && result.action === 'contact' ? 'verified' : 'rejected';
}

async function sendEnquiryEmail(enquiry: EnquiryValues, apiKey: string, from: string) {
  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from,
    to: COMPANY_INFO.email,
    // Let the team reply directly to the visitor from their inbox.
    replyTo: enquiry.get('email'),
    subject: `Website enquiry: ${enquiry.get('service')}`,
    text: formatEnquiryEmailBody(enquiry),
  });

  return !error && Boolean(data?.id);
}

function formatEnquiryEmailBody(enquiry: EnquiryValues) {
  return CONTACT_FORM.fields
    .flatMap(({ name, label }) => {
      const value = enquiry.get(name);
      return value ? [`${label}: ${value}`] : [];
    })
    .join('\n\n');
}
