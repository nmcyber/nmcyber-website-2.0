import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { COMPANY_INFO, CONTACT_FORM } from '@/utils/constants';
import { validateEnquiryField } from '@/utils/contact-enquiry';

export async function POST(request: Request) {
  // Treat malformed JSON as invalid input so the visitor gets a clear error.
  const body: unknown = await request.json().catch(() => null);

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Please check your enquiry details.' }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  const enquiry = new Map<string, string>();

  // Use the form’s field list to validate submissions and ignore unexpected fields.
  for (const field of CONTACT_FORM.fields) {
    const value = Object.hasOwn(input, field.name) ? input[field.name] : '';
    if (typeof value !== 'string') {
      return NextResponse.json({ error: 'Please check your enquiry details.' }, { status: 400 });
    }

    const validation = validateEnquiryField(field, value);

    if (validation !== true) {
      return NextResponse.json({ error: validation }, { status: 400 });
    }
    enquiry.set(field.name, value.trim());
  }

  const token = input.token;
  if (typeof token !== 'string' || !token.trim() || token.length > 2048) {
    return NextResponse.json(
      { error: 'Please complete the human verification check.' },
      { status: 400 }
    );
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!secret || !apiKey || !from) {
    console.error('Contact email or verification configuration is missing.');
    return NextResponse.json({ error: CONTACT_FORM.sendError }, { status: 503 });
  }

  try {
    const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(8000),
    });
    if (!verification.ok) {
      console.error('Contact verification service returned an error.', verification.status);
      return NextResponse.json({ error: CONTACT_FORM.sendError }, { status: 502 });
    }

    // Check that Turnstile verified this token for the contact form.
    const result = (await verification.json()) as { success?: boolean; action?: string };
    if (result.success !== true || result.action !== 'contact') {
      return NextResponse.json(
        { error: 'Verification failed. Please try again.' },
        { status: 403 }
      );
    }

    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: COMPANY_INFO.email,
      // Let the team reply directly to the visitor from their inbox.
      replyTo: enquiry.get('email'),
      subject: `Website enquiry: ${enquiry.get('service')}`,
      text: CONTACT_FORM.fields
        .flatMap(({ name, label }) => {
          const value = enquiry.get(name);
          return value ? [`${label}: ${value}`] : [];
        })
        .join('\n\n'),
    });

    // Only confirm the submission after Resend accepts the email.
    if (error || !data?.id) {
      console.error('Resend did not accept the contact enquiry.');
      return NextResponse.json({ error: CONTACT_FORM.sendError }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch {
    console.error('Contact enquiry delivery or verification failed.');
    return NextResponse.json({ error: CONTACT_FORM.sendError }, { status: 502 });
  }
}
