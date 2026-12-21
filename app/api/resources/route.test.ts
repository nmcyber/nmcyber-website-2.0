import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { afterEach, beforeEach, test } from 'node:test';
import { verifyUnsubscribeSignature } from '@/app/emails/newsletter-unsubscribe';
import { emailGuides } from '@/components/resources/resource-catalogue';
import { POST } from './route';

const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  UNPROCESSABLE_ENTITY: 422,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
} as const;

const TURNSTILE_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const RESEND_URL = 'https://api.resend.com';

const TEST_ENV = {
  TURNSTILE_SECRET_KEY: 'test-turnstile-secret',
  RESEND_API_KEY: 're_test',
  RESEND_FROM_EMAIL: 'sender@example.com',
  UNSUBSCRIBE_SECRET: 'test-unsubscribe-secret',
};

const validSubmission = {
  email: 'reader@example.com',
  guideId: 'small-business-checklist',
  token: 'test-token',
  optIn: false,
};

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

for (const guide of emailGuides) {
  test(`emails the correct PDF for ${guide.id} without accessing contacts`, async () => {
    // Arrange
    const requests = mockExternalApis();

    // Act
    const response = await submitGuide({ guideId: guide.id });

    // Assert
    assert.equal(response.status, HTTP_STATUS.OK);
    assert.deepEqual(await response.json(), { success: true });
    assert.deepEqual(
      requests.map(({ kind }) => kind),
      ['verification', 'guide']
    );

    const [verification, delivery] = requests;
    const verificationBody = new URLSearchParams(await verification.request.text());
    assert.equal(verificationBody.get('response'), validSubmission.token);
    assert.equal(verificationBody.get('secret'), TEST_ENV.TURNSTILE_SECRET_KEY);

    const email = await delivery.request.json();
    assert.equal(email.from, 'NMCYBER <sender@example.com>');
    assert.equal(email.to, validSubmission.email);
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

const invalidSubmissions = [
  { reason: 'invalid email', overrides: { email: 'invalid' } },
  { reason: 'unknown guide', overrides: { guideId: '../invalid' } },
  { reason: 'missing token', overrides: { token: '' } },
];

for (const { reason, overrides } of invalidSubmissions) {
  test(`rejects a request with ${reason} before external calls`, async () => {
    // Arrange
    const requests = mockExternalApis();

    // Act
    const response = await submitGuide({ ...overrides, optIn: true });

    // Assert
    assert.equal(response.status, HTTP_STATUS.BAD_REQUEST);
    assert.deepEqual(requests, []);
  });
}

test('rejects a failed verification before sending the guide or subscribing', async () => {
  // Arrange
  const requests = mockExternalApis({ verification: () => Response.json({ success: false }) });

  // Act
  const response = await submitGuide({ optIn: true });

  // Assert
  assert.equal(response.status, HTTP_STATUS.FORBIDDEN);
  assert.deepEqual(
    requests.map(({ kind }) => kind),
    ['verification']
  );
});

test('rejects a token issued to another form before sending the guide or subscribing', async () => {
  // Arrange
  const requests = mockExternalApis({
    verification: () => Response.json({ success: true, action: 'contact' }),
  });

  // Act
  const response = await submitGuide({ optIn: true });

  // Assert
  assert.equal(response.status, HTTP_STATUS.FORBIDDEN);
  assert.deepEqual(
    requests.map(({ kind }) => kind),
    ['verification']
  );
});

const verificationOutages = [
  {
    reason: 'returns an error',
    verification: () => new Response(null, { status: HTTP_STATUS.SERVICE_UNAVAILABLE }),
  },
  {
    reason: 'cannot be reached',
    verification: () => Promise.reject(new TypeError('fetch failed')),
  },
];

for (const { reason, verification } of verificationOutages) {
  test(`returns Bad Gateway (502) without sending anything when Turnstile ${reason}`, async () => {
    // Arrange
    const requests = mockExternalApis({ verification });

    // Act
    const response = await submitGuide({ optIn: true });

    // Assert
    assert.equal(response.status, HTTP_STATUS.BAD_GATEWAY);
    assert.deepEqual(
      requests.map(({ kind }) => kind),
      ['verification']
    );
  });
}

test('stops waiting for Turnstile when the verification timeout expires', async () => {
  // Arrange
  const originalTimeout = AbortSignal.timeout;
  AbortSignal.timeout = () => AbortSignal.abort(new DOMException('Timed out', 'TimeoutError'));
  const requests = mockExternalApis({
    verification: async ({ signal }) => {
      signal.throwIfAborted();
      return Response.json({ success: true, action: 'resources' });
    },
  });

  try {
    // Act
    const response = await submitGuide({ optIn: true });

    // Assert
    assert.equal(response.status, HTTP_STATUS.BAD_GATEWAY);
    assert.deepEqual(
      requests.map(({ kind }) => kind),
      ['verification']
    );
  } finally {
    AbortSignal.timeout = originalTimeout;
  }
});

test('requires boolean consent to subscribe', async () => {
  const requests = mockExternalApis();

  for (const optIn of [undefined, 'true']) {
    const response = await submitGuide({ optIn });
    assert.equal(response.status, HTTP_STATUS.OK);
    assert.deepEqual(await response.json(), { success: true });
  }

  assert.deepEqual(
    requests.map(({ kind }) => kind),
    ['verification', 'guide', 'verification', 'guide']
  );
});

test('creates a contact and sends separate welcome email with signed unsubscribe headers', async () => {
  // Arrange
  const requests = mockExternalApis();

  // Act
  const response = await submitGuide({ optIn: true });

  // Assert
  assert.equal(response.status, HTTP_STATUS.OK);
  assert.deepEqual(await response.json(), { success: true, subscription: 'subscribed' });

  const contactRequest = requests.find(({ kind }) => kind === 'create');
  assert.ok(contactRequest);
  assert.deepEqual(await contactRequest.request.json(), {
    email: validSubmission.email,
    unsubscribed: false,
  });

  const welcomeRequest = requests.find(({ kind }) => kind === 'welcome');
  assert.ok(welcomeRequest);

  const welcome = await welcomeRequest.request.json();
  assert.equal(welcome.to, validSubmission.email);
  assert.equal(welcome.attachments, undefined);
  assert.equal(welcome.headers['List-Unsubscribe-Post'], 'List-Unsubscribe=One-Click');

  const unsubscribe = new URL(welcome.headers['List-Unsubscribe'].slice(1, -1));
  assert.equal(unsubscribe.pathname, '/api/newsletter/unsubscribe');
  assert.equal(unsubscribe.searchParams.get('email'), validSubmission.email);
  assert.ok(
    verifyUnsubscribeSignature(validSubmission.email, unsubscribe.searchParams.get('sig') ?? '')
  );
});

test('keeps active contacts without sending another welcome email', async () => {
  // Arrange
  const requests = mockExternalApis({ lookup: () => Response.json({ unsubscribed: false }) });

  // Act
  const response = await submitGuide({ optIn: true });

  // Assert
  assert.equal(response.status, HTTP_STATUS.OK);
  assert.deepEqual(await response.json(), { success: true, subscription: 'subscribed' });
  assert.deepEqual(newsletterRequestKinds(requests), ['lookup']);
});

test('reactivates an opted-out contact and sends a new welcome email', async () => {
  // Arrange
  const requests = mockExternalApis({ lookup: () => Response.json({ unsubscribed: true }) });

  // Act
  const response = await submitGuide({ optIn: true });

  // Assert
  assert.equal(response.status, HTTP_STATUS.OK);
  assert.deepEqual(await response.json(), { success: true, subscription: 'subscribed' });
  assert.deepEqual(newsletterRequestKinds(requests), ['lookup', 'update', 'welcome']);

  const update = requests.find(({ kind }) => kind === 'update');
  assert.ok(update);
  assert.deepEqual(await update.request.json(), { unsubscribed: false });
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

  assert.equal(response.status, HTTP_STATUS.OK);
  assert.deepEqual(await response.json(), { success: true, subscription: 'subscribed' });
});

test('reports guide delivery failure while confirming newsletter signup', async () => {
  // Arrange
  mockExternalApis({ guide: rejectDelivery });

  // Act
  const response = await submitGuide({ optIn: true });

  // Assert
  assert.equal(response.status, HTTP_STATUS.BAD_GATEWAY);
  assert.equal((await response.json()).subscription, 'subscribed');
});

test('confirms guide delivery when newsletter signup fails', async () => {
  // Arrange
  const requests = mockExternalApis({ create: rejectDelivery });

  // Act
  const response = await submitGuide({ optIn: true });

  // Assert
  assert.equal(response.status, HTTP_STATUS.OK);
  assert.deepEqual(await response.json(), { success: true, subscription: 'failed' });
  assert.deepEqual(newsletterRequestKinds(requests), ['lookup', 'create']);
});

test('reports welcome email failure after successful signup and guide delivery', async () => {
  // Arrange
  mockExternalApis({ welcome: rejectDelivery });

  // Act
  const response = await submitGuide({ optIn: true });

  // Assert
  assert.equal(response.status, HTTP_STATUS.OK);
  assert.deepEqual(await response.json(), { success: true, subscription: 'welcome-failed' });
});

function submitGuide(overrides: Record<string, unknown> = {}) {
  return POST(
    new Request('http://localhost/api/resources', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...validSubmission, ...overrides }),
    })
  );
}

type RequestKind = 'verification' | 'guide' | 'welcome' | 'lookup' | 'create' | 'update';
type RecordedRequest = { kind: RequestKind; request: Request };

const defaultResponses: Record<RequestKind, () => Response> = {
  verification: () => Response.json({ success: true, action: 'resources' }),
  guide: () => Response.json({ id: 'guide-email' }),
  welcome: () => Response.json({ id: 'welcome-email' }),
  lookup: () => resendError('not_found', HTTP_STATUS.NOT_FOUND),
  create: () => Response.json({ id: 'contact' }),
  update: () => Response.json({ id: 'contact' }),
};

function mockExternalApis(
  overrides: Partial<Record<RequestKind, (request: Request) => Response | Promise<Response>>> = {}
) {
  const requests: RecordedRequest[] = [];
  globalThis.fetch = Object.assign(
    async (input: Parameters<typeof fetch>[0], init?: RequestInit) => {
      const request = new Request(input, init);
      const kind = await getRequestKind(request);
      requests.push({ kind, request });
      return (overrides[kind] ?? defaultResponses[kind])(request);
    },
    originalFetch
  );

  return requests;
}

async function getRequestKind(request: Request): Promise<RequestKind> {
  if (request.url === TURNSTILE_URL) return 'verification';

  const { origin, pathname } = new URL(request.url);
  assert.equal(origin, RESEND_URL);

  if (pathname === '/emails') {
    const { attachments } = await request.clone().json();
    return attachments ? 'guide' : 'welcome';
  }

  if (pathname.startsWith('/contacts/')) {
    assert.equal(decodeURIComponent(pathname.slice('/contacts/'.length)), validSubmission.email);
    if (request.method === 'GET') return 'lookup';
    if (request.method === 'PATCH') return 'update';
  }

  assert.equal(pathname, '/contacts');
  assert.equal(request.method, 'POST');
  return 'create';
}

function newsletterRequestKinds(requests: RecordedRequest[]) {
  return requests
    .map(({ kind }) => kind)
    .filter((kind) => kind !== 'guide' && kind !== 'verification');
}

function rejectDelivery() {
  return resendError('validation_error', HTTP_STATUS.UNPROCESSABLE_ENTITY);
}

function resendError(name: string, statusCode: number) {
  return Response.json({ name, statusCode, message: name }, { status: statusCode });
}
