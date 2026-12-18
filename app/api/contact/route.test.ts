import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { COMPANY_INFO, CONTACT_FORM } from '@/utils/constants';
import { POST } from './route';

const turnstileUrl = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const resendUrl = 'https://api.resend.com/emails';
const submission = {
  name: 'Sarah Chen',
  email: 'sarah+contact@example.com',
  service: 'Incident readiness exercise',
  message: 'Can you help us plan an exercise?\nWe have ten participants.',
  token: 'test-token',
};

const testEnv = {
  TURNSTILE_SECRET_KEY: 'test-turnstile-secret',
  RESEND_API_KEY: 're_test',
  RESEND_FROM_EMAIL: 'sender@example.com',
};

const originalFetch = globalThis.fetch;
const originalEnv = Object.keys(testEnv).map((key) => [key, process.env[key]] as const);
let requests: Request[];

beforeEach(() => {
  requests = [];
  Object.assign(process.env, testEnv);
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const [key, value] of originalEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test('sends the internal enquiry after Turnstile verifies the submission', async () => {
  mockExternalApis({
    turnstile: { success: true, action: 'contact' },
    resend: { id: 'test-email-id' },
  });

  const response = await submitEnquiry();

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.deepEqual(
    requests.map(({ url }) => url),
    [turnstileUrl, resendUrl]
  );

  const verification = new URLSearchParams(await requests[0].text());
  assert.equal(verification.get('response'), submission.token);
  assert.equal(verification.get('secret'), testEnv.TURNSTILE_SECRET_KEY);

  const email = await requests[1].json();
  assert.equal(email.from, testEnv.RESEND_FROM_EMAIL);
  assert.equal(email.to, COMPANY_INFO.email);
  assert.equal(email.reply_to, submission.email);
  assert.equal(email.subject, `Website enquiry: ${submission.service}`);
  assert.ok(email.text.includes(submission.message));
  assert.ok(email.html.includes(submission.message.replace('\n', '<br>')));
});

test('rejects a malformed email before calling either service', async () => {
  mockExternalApis({});

  const response = await submitEnquiry({ email: 'victor,dev@example.com' });

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { error: 'Please enter a valid email address.' });
  assert.deepEqual(requests, []);
});

for (const [description, turnstile] of [
  ['Turnstile rejects the token', { success: false }],
  ['the token is for another form', { success: true, action: 'newsletter' }],
] as const) {
  test(`returns 403 when ${description}`, async () => {
    mockExternalApis({ turnstile });

    const response = await submitEnquiry();

    assert.equal(response.status, 403);
    assert.deepEqual(
      requests.map(({ url }) => url),
      [turnstileUrl]
    );
  });
}

test('returns 502 when Resend rejects delivery', async () => {
  mockExternalApis({
    turnstile: { success: true, action: 'contact' },
    resend: { name: 'validation_error', message: 'Test delivery rejection' },
    resendStatus: 422,
  });

  const response = await submitEnquiry();

  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), { error: CONTACT_FORM.sendError });
  assert.deepEqual(
    requests.map(({ url }) => url),
    [turnstileUrl, resendUrl]
  );
});

function submitEnquiry(overrides: Partial<typeof submission> = {}) {
  return POST(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...submission, ...overrides }),
    })
  );
}

function mockExternalApis({
  turnstile,
  resend,
  resendStatus = 200,
}: {
  turnstile?: { success: boolean; action?: string };
  resend?: Record<string, string>;
  resendStatus?: number;
}) {
  const mockFetch: typeof fetch = Object.assign(
    async (input: Parameters<typeof fetch>[0], init?: RequestInit) => {
      const request = new Request(input, init);
      requests.push(request);

      if (request.url === turnstileUrl && turnstile) return Response.json(turnstile);
      if (request.url === resendUrl && resend) {
        return Response.json(resend, { status: resendStatus });
      }
      throw new Error(`Unexpected request in contact test: ${request.url}`);
    },
    originalFetch
  );
  globalThis.fetch = mockFetch;
}
