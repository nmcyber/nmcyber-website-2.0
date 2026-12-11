import { createHmac, timingSafeEqual } from 'node:crypto';

/**
 * HMAC-SHA256 helpers for generating and verifying tamper-proof
 * newsletter unsubscribe links (`/api/newsletter/unsubscribe`).
 *
 * Uses `UNSUBSCRIBE_SECRET` if set, falling back to `RESEND_API_KEY`.
 * Signatures are verified with `timingSafeEqual` to prevent timing attacks.
 */

function getSecret(): string {
  const secret = process.env.UNSUBSCRIBE_SECRET || process.env.RESEND_API_KEY;
  if (!secret) {
    throw new Error('Missing signing secret for unsubscribe links.');
  }
  return secret;
}

export function signUnsubscribeEmail(email: string): string {
  const normalized = email.trim().toLowerCase();
  return createHmac('sha256', getSecret()).update(normalized).digest('hex');
}

export function verifyUnsubscribeSignature(email: string, signature: string): boolean {
  const expected = signUnsubscribeEmail(email);
  const expectedBuf = Buffer.from(expected, 'utf8');
  const providedBuf = Buffer.from(signature, 'utf8');

  if (expectedBuf.length !== providedBuf.length) {
    return false;
  }

  return timingSafeEqual(expectedBuf, providedBuf);
}

export function buildUnsubscribeUrl(email: string, origin: string): string {
  const normalized = email.trim().toLowerCase();
  const sig = signUnsubscribeEmail(normalized);
  const url = new URL('/api/newsletter/unsubscribe', origin);
  url.searchParams.set('email', normalized);
  url.searchParams.set('sig', sig);
  return url.toString();
}
