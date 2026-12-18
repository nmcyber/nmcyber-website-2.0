import type { Resend } from 'resend';
import { buildUnsubscribeUrl } from '@/app/emails/newsletter-unsubscribe';
import { getNewsletterWelcomeEmail } from '@/app/emails/newsletter-welcome';
import { COMPANY_INFO } from '@/utils/constants';

type SubscriptionResult = 'subscribed' | 'failed' | 'welcome-failed';

export async function subscribeToNewsletter(
  resend: Resend,
  address: string,
  origin: string,
  sender?: string
): Promise<SubscriptionResult> {
  const email = address.trim().toLowerCase();

  try {
    const { data: contact, error: lookupError } = await resend.contacts.get({ email });
    if (lookupError && lookupError.statusCode !== 404 && lookupError.name !== 'not_found') {
      console.error('Resend contact lookup failed:', lookupError.name);
      return 'failed';
    }

    if (contact && !contact.unsubscribed) return 'subscribed';

    const subscription = { email, unsubscribed: false };
    const { error } = contact
      ? await resend.contacts.update(subscription)
      : await resend.contacts.create(subscription);

    if (error) {
      console.error('Resend newsletter subscription failed:', error.name);
      return 'failed';
    }
  } catch {
    console.error('Unexpected error while subscribing a newsletter contact.');
    return 'failed';
  }

  if (!sender) {
    console.warn('Missing RESEND_FROM_EMAIL for the newsletter welcome email.');
    return 'welcome-failed';
  }

  return sendNewsletterWelcomeEmail(resend, email, origin, sender);
}

async function sendNewsletterWelcomeEmail(
  resend: Resend,
  email: string,
  origin: string,
  sender: string
): Promise<SubscriptionResult> {
  try {
    const unsubscribeUrl = buildUnsubscribeUrl(email, origin);
    const { error } = await resend.emails.send({
      from: sender,
      to: email,
      replyTo: COMPANY_INFO.email,
      ...getNewsletterWelcomeEmail(unsubscribeUrl),
    });

    if (error) {
      console.error('Newsletter welcome email failed:', error.name);
      return 'welcome-failed';
    }

    return 'subscribed';
  } catch {
    console.error('Unexpected error while sending the newsletter welcome email.');
    return 'welcome-failed';
  }
}
