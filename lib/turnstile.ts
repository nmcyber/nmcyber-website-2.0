const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const VERIFY_TIMEOUT_MS = 8000;
const MAX_TOKEN_LENGTH = 2048;

type TurnstileResult = 'verified' | 'rejected' | 'unavailable';

export function isTurnstileToken(token: unknown): token is string {
  return typeof token === 'string' && token.trim() !== '' && token.length <= MAX_TOKEN_LENGTH;
}

/** Pass `expectedAction` to reject tokens issued to a different form. */
export async function verifyTurnstile(
  token: string,
  secret: string,
  expectedAction?: string
): Promise<TurnstileResult> {
  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(VERIFY_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error('Turnstile verification returned an error.', response.status);
      return 'unavailable';
    }

    const result = (await response.json()) as {
      success?: boolean;
      action?: string;
      'error-codes'?: string[];
    };
    const isExpectedAction = expectedAction === undefined || result.action === expectedAction;
    if (result.success === true && isExpectedAction) return 'verified';

    console.warn('Turnstile rejected a token.', {
      errorCodes: result['error-codes'],
      action: result.action,
      expectedAction,
    });
    return 'rejected';
  } catch (error) {
    console.error(
      'Turnstile verification could not be completed.',
      error instanceof Error ? error.name : 'UnknownError'
    );
    return 'unavailable';
  }
}
