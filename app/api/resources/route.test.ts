import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { afterEach, beforeEach, test } from 'node:test';
import { verifyUnsubscribeSignature } from '@/app/emails/newsletter-unsubscribe';
import { emailGuides } from '@/components/resources/resource-catalogue';
import { POST } from './route';

const TURNSTILE_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const RESEND_URL = 'https://api.resend.com';

const testEnv = {
  TURNSTILE_SECRET_KEY: 'test-turnstile-secret',
  RESEND_API_KEY: 're_test',
  RESEND_FROM_EMAIL: 'sender@example.com',
  UNSUBSCRIBE_SECRET: 'test-unsubscribe-secret',
};

const submission = {
  email: 'reader@example.com',
  guideId: 'small-business-checklist',
  token: 'test-token',
  optIn: false,
};

const originalFetch = globalThis.fetch;
const originalEnv = Object.keys(testEnv).map((key) => [key, process.env[key]] as const);

beforeEach(() => {
  Object.assign(process.env, testEnv);
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const [key, value] of originalEnv) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

for (const guide of emailGuides) {
  test(`emails the correct PDF for ${guide.id} without accessing contacts`, async () => {
    const receipts = mockExternalApis();

    const response = await submitGuide({ guideId: guide.id });

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { success: true });
    assert.deepEqual(
      receipts.map(({ kind }) => kind),
      ['verification', 'guide']
    );

    const email = receipts[1].payload;
    assert.equal(email.from, 'NMCYBER <sender@example.com>');
    assert.equal(email.to, submission.email);
    assert.equal(email.reply_to, 'info@nmcyber.com.au');
    assert.equal(email.subject, `Your ${guide.title}`);
    assert.match(email.html, /Your requested PDF is attached/);
    assert.match(email.text, /https:\/\/nmcyber\.com\.au\/contact-us/);
    assert.equal(email.attachments?.length, 1);

    const attachment = email.attachments[0];
    assert.equal(attachment.filename, guide.filename);
    assert.deepEqual(
      Buffer.from(attachment.content, 'base64'),
      await readFile(`output/pdf/${guide.filename}`)
    );
  });
}

test('rejects invalid email, unknown guide and missing token before external calls', async () => {
  const receipts = mockExternalApis();

  for (const overrides of [{ email: 'invalid' }, { guideId: '../invalid' }, { token: '' }]) {
    const response = await submitGuide({ ...overrides, optIn: true });
    assert.equal(response.status, 400);
  }

  assert.deepEqual(receipts, []);
});

test('rejects a failed verification before sending the guide or subscribing', async () => {
  const receipts = mockExternalApis({ verification: () => Response.json({ success: false }) });

  const response = await submitGuide({ optIn: true });

  assert.equal(response.status, 403);
  assert.deepEqual(
    receipts.map(({ kind }) => kind),
    ['verification']
  );
});

test('requires boolean consent to subscribe', async () => {
  const receipts = mockExternalApis();

  for (const optIn of [undefined, 'true']) {
    const response = await submitGuide({ optIn });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { success: true });
  }

  assert.deepEqual(
    receipts.map(({ kind }) => kind),
    ['verification', 'guide', 'verification', 'guide']
  );
});

test('creates a contact and sends separate welcome email with signed unsubscribe headers', async () => {
  const receipts = mockExternalApis();

  const response = await submitGuide({ optIn: true });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true, subscription: 'subscribed' });
  assert.deepEqual(receipts.find(({ kind }) => kind === 'create')?.payload, {
    email: submission.email,
    unsubscribed: false,
  });

  const welcome = receipts.find(({ kind }) => kind === 'welcome')?.payload;
  assert.ok(welcome);
  assert.equal(welcome.to, submission.email);
  assert.equal(welcome.attachments, undefined);
  assert.equal(welcome.headers['List-Unsubscribe-Post'], 'List-Unsubscribe=One-Click');
  const unsubscribe = new URL(welcome.headers['List-Unsubscribe'].slice(1, -1));
  assert.equal(unsubscribe.pathname, '/api/newsletter/unsubscribe');
  assert.equal(unsubscribe.searchParams.get('email'), submission.email);
  assert.ok(
    verifyUnsubscribeSignature(submission.email, unsubscribe.searchParams.get('sig') ?? '')
  );
});

test('keeps active contacts and reactivates opted-out contacts without creating duplicates', async () => {
  for (const unsubscribed of [false, true]) {
    const receipts = mockExternalApis({ lookup: () => Response.json({ unsubscribed }) });

    const response = await submitGuide({ optIn: true });

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { success: true, subscription: 'subscribed' });
    const newsletterCalls = receipts.filter(
      ({ kind }) => kind !== 'guide' && kind !== 'verification'
    );
    assert.deepEqual(
      newsletterCalls.map(({ kind }) => kind),
      unsubscribed ? ['lookup', 'update', 'welcome'] : ['lookup']
    );
    if (unsubscribed) {
      assert.deepEqual(newsletterCalls[1].payload, { unsubscribed: false });
    }
  }
});

test('starts newsletter lookup and guide delivery independently', { timeout: 4000 }, async () => {
  const lookupStarted = Promise.withResolvers<void>();
  const deliveryStarted = Promise.withResolvers<void>();
  mockExternalApis({
    lookup: async () => {
      lookupStarted.resolve();
      await deliveryStarted.promise;
      return Response.json({ unsubscribed: false });
    },
    guide: async () => {
      deliveryStarted.resolve();
      await lookupStarted.promise;
      return Response.json({ id: 'guide-email' });
    },
  });

  const response = await submitGuide({ optIn: true });

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true, subscription: 'subscribed' });
});

test('reports guide, signup and welcome failures independently', async () => {
  mockExternalApis({ guide: () => resendError('validation_error', 422) });
  const guideFailed = await submitGuide({ optIn: true });
  assert.equal(guideFailed.status, 502);
  assert.equal((await guideFailed.json()).subscription, 'subscribed');

  const receipts = mockExternalApis({ create: () => resendError('validation_error', 422) });
  const signupFailed = await submitGuide({ optIn: true });
  assert.equal(signupFailed.status, 200);
  assert.deepEqual(await signupFailed.json(), { success: true, subscription: 'failed' });
  assert.ok(receipts.every(({ kind }) => kind !== 'welcome'));

  mockExternalApis({ welcome: () => resendError('validation_error', 422) });
  const welcomeFailed = await submitGuide({ optIn: true });
  assert.equal(welcomeFailed.status, 200);
  assert.deepEqual(await welcomeFailed.json(), { success: true, subscription: 'welcome-failed' });
});

function submitGuide(overrides: Record<string, unknown> = {}) {
  return POST(
    new Request('http://localhost/api/resources', {
      method: 'POST',
      body: JSON.stringify({ ...submission, ...overrides }),
    })
  );
}

type RequestKind = 'verification' | 'guide' | 'welcome' | 'lookup' | 'create' | 'update';
type ResendPayload = {
  from: string;
  to: string;
  reply_to: string;
  subject: string;
  html: string;
  text: string;
  attachments: { filename: string; content: string }[];
  headers: Record<string, string>;
};

const defaultResponses: Record<RequestKind, () => Response> = {
  verification: () => Response.json({ success: true }),
  guide: () => Response.json({ id: 'guide-email' }),
  welcome: () => Response.json({ id: 'welcome-email' }),
  lookup: () => resendError('not_found', 404),
  create: () => Response.json({ id: 'contact' }),
  update: () => Response.json({ id: 'contact' }),
};

function mockExternalApis(
  overrides: Partial<Record<RequestKind, () => Response | Promise<Response>>> = {}
) {
  const receipts: { kind: RequestKind; payload: ResendPayload }[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    if (request.url === TURNSTILE_URL) {
      const body = new URLSearchParams(await request.text());
      assert.equal(body.get('response'), submission.token);
      receipts.push({ kind: 'verification', payload: {} as ResendPayload });
      return (overrides.verification ?? defaultResponses.verification)();
    }

    assert.equal(new URL(request.url).origin, RESEND_URL);
    const payload = request.method === 'GET' ? ({} as ResendPayload) : await request.json();
    const kind = getRequestKind(request, payload);
    receipts.push({ kind, payload });
    return (overrides[kind] ?? defaultResponses[kind])();
  }) as typeof fetch;
  return receipts;
}

function getRequestKind(request: Request, payload: ResendPayload): RequestKind {
  const { pathname } = new URL(request.url);
  if (pathname === '/emails') return payload.attachments ? 'guide' : 'welcome';
  if (pathname.startsWith('/contacts/')) {
    assert.equal(decodeURIComponent(pathname.slice('/contacts/'.length)), submission.email);
    if (request.method === 'GET') return 'lookup';
    if (request.method === 'PATCH') return 'update';
  }
  assert.equal(pathname, '/contacts');
  assert.equal(request.method, 'POST');
  return 'create';
}

function resendError(name: string, statusCode: number) {
  return Response.json({ name, statusCode, message: name }, { status: statusCode });
}
