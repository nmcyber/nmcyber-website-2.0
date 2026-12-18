import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { COMPANY_INFO, CONTACT_FORM } from '@/utils/constants';
import { POST } from './route';

const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  FORBIDDEN: 403,
  UNPROCESSABLE_ENTITY: 422,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
} as const;

const TURNSTILE_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const RESEND_URL = 'https://api.resend.com/emails';
const validSubmission = {
  name: 'Sarah Chen',
  email: 'sarah+contact@example.com',
  service: 'Incident readiness exercise',
  message: 'Can you help us plan an exercise?\nWe have ten participants.',
  token: 'test-token',
};

const TEST_ENV = {
  TURNSTILE_SECRET_KEY: 'test-turnstile-secret',
  RESEND_API_KEY: 're_test',
  RESEND_FROM_EMAIL: 'sender@example.com',
};

const verifiedContactToken = { success: true, action: 'contact' };
const originalFetch = globalThis.fetch;
const originalEnv = Object.keys(TEST_ENV).map((key) => [key, process.env[key]] as const);

beforeEach(() => {
  Object.assign(process.env, TEST_ENV);
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const [key, value] of originalEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test('sends the internal enquiry after Turnstile verifies the enquiry', async () => {
  // Arrange
  const requests = mockExternalApis({
    [TURNSTILE_URL]: Response.json(verifiedContactToken),
    [RESEND_URL]: Response.json({ id: 'test-email-id' }),
  });

  // Act
  const response = await submitEnquiry();

  // Assert
  assert.equal(response.status, HTTP_STATUS.OK);
  assert.deepEqual(await response.json(), { success: true });
  assert.deepEqual(
    requests.map(({ url }) => url),
    [TURNSTILE_URL, RESEND_URL]
  );

  const [turnstileRequest, resendRequest] = requests;
  const verification = new URLSearchParams(await turnstileRequest.text());
  assert.equal(verification.get('response'), validSubmission.token);
  assert.equal(verification.get('secret'), TEST_ENV.TURNSTILE_SECRET_KEY);

  const email = await resendRequest.json();
  assert.equal(email.from, TEST_ENV.RESEND_FROM_EMAIL);
  assert.equal(email.to, COMPANY_INFO.email);
  assert.equal(email.reply_to, validSubmission.email);
  assert.equal(email.subject, `Website enquiry: ${validSubmission.service}`);
  assert.ok(email.text.includes(validSubmission.message));
  assert.ok(email.html.includes(validSubmission.message.replace('\n', '<br>')));
});

test('rejects a malformed email (400) before calling either service', async () => {
  // Arrange
  const requests = mockExternalApis({});

  // Act
  const response = await submitEnquiry({ email: 'victor,dev@example.com' });

  // Assert
  assert.equal(response.status, HTTP_STATUS.BAD_REQUEST);
  assert.deepEqual(await response.json(), { error: 'Please enter a valid email address.' });
  assert.equal(requests.length, 0);
});

test('rejects a missing token (400) before calling either service', async () => {
  // Arrange
  const requests = mockExternalApis({});
  const submissionWithoutToken = { token: undefined };

  // Act
  const response = await submitEnquiry(submissionWithoutToken);

  // Assert
  assert.equal(response.status, HTTP_STATUS.BAD_REQUEST);
  assert.deepEqual(await response.json(), {
    error: 'Please complete the human verification check.',
  });
  assert.equal(requests.length, 0);
});

test('returns Forbidden (403) when Turnstile rejects the token', async () => {
  // Arrange
  const requests = mockExternalApis({
    [TURNSTILE_URL]: Response.json({ success: false }),
  });

  // Act
  const response = await submitEnquiry();

  // Assert
  assert.equal(response.status, HTTP_STATUS.FORBIDDEN);
  assert.deepEqual(
    requests.map(({ url }) => url),
    [TURNSTILE_URL]
  );
});

test('returns Forbidden (403) when the token belongs to another form', async () => {
  // Arrange
  const requests = mockExternalApis({
    [TURNSTILE_URL]: Response.json({ success: true, action: 'newsletter' }),
  });

  // Act
  const response = await submitEnquiry();

  // Assert
  assert.equal(response.status, HTTP_STATUS.FORBIDDEN);
  assert.deepEqual(
    requests.map(({ url }) => url),
    [TURNSTILE_URL]
  );
});

test('returns Bad Gateway (502) when Turnstile is unavailable', async () => {
  // Arrange
  const requests = mockExternalApis({
    [TURNSTILE_URL]: new Response(null, { status: HTTP_STATUS.SERVICE_UNAVAILABLE }),
  });

  // Act
  const response = await submitEnquiry();

  // Assert
  assert.equal(response.status, HTTP_STATUS.BAD_GATEWAY);
  assert.deepEqual(await response.json(), { error: CONTACT_FORM.sendError });
  assert.deepEqual(
    requests.map(({ url }) => url),
    [TURNSTILE_URL]
  );
});

test('returns Bad Gateway (502) when Resend rejects delivery with 422', async () => {
  // Arrange
  const requests = mockExternalApis({
    [TURNSTILE_URL]: Response.json(verifiedContactToken),
    [RESEND_URL]: Response.json(
      { name: 'validation_error', message: 'Test delivery rejection' },
      { status: HTTP_STATUS.UNPROCESSABLE_ENTITY }
    ),
  });

  // Act
  const response = await submitEnquiry();

  // Assert
  assert.equal(response.status, HTTP_STATUS.BAD_GATEWAY);
  assert.deepEqual(await response.json(), { error: CONTACT_FORM.sendError });
  assert.deepEqual(
    requests.map(({ url }) => url),
    [TURNSTILE_URL, RESEND_URL]
  );
});

function submitEnquiry(overrides: Partial<typeof validSubmission> = {}) {
  return POST(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...validSubmission, ...overrides }),
    })
  );
}

function mockExternalApis(responsesByUrl: Partial<Record<string, Response>>) {
  const requests: Request[] = [];

  globalThis.fetch = Object.assign(
    async (input: Parameters<typeof fetch>[0], init?: RequestInit) => {
      const request = new Request(input, init);
      requests.push(request);

      const response = responsesByUrl[request.url];
      if (!response) throw new Error(`Unexpected request in contact test: ${request.url}`);
      return response.clone();
    },
    originalFetch
  );

  return requests;
}
