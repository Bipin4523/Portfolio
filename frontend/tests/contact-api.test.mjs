import assert from 'node:assert/strict';
import test from 'node:test';
import contactHandler from '../api/contact.js';
import healthHandler from '../api/health.js';

function createMockRes() {
  return {
    statusCode: 200,
    body: null,
    ended: false,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
    end() {
      this.ended = true;
      return this;
    },
  };
}

test('health handler reports status without leaking keys', () => {
  const prevKey = process.env.RESEND_API_KEY;
  process.env.RESEND_API_KEY = '';
  const res = createMockRes();
  healthHandler({ method: 'GET' }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.status, 'ok');
  assert.equal(res.body.email_configured, false);
  process.env.RESEND_API_KEY = prevKey;
});

test('contact handler rejects non-POST with 405', async () => {
  const res = createMockRes();
  await contactHandler({ method: 'GET' }, res);
  assert.equal(res.statusCode, 405);
});

test('contact handler validates input fields and returns 422', async () => {
  const res = createMockRes();
  await contactHandler(
    {
      method: 'POST',
      body: {
        name: 'A',
        email: 'bad-email',
        subject: 'Hi',
        message: 'short',
      },
    },
    res
  );
  assert.equal(res.statusCode, 422);
});

test('contact handler returns 503 when RESEND_API_KEY is missing', async () => {
  const prevKey = process.env.RESEND_API_KEY;
  process.env.RESEND_API_KEY = '';
  const res = createMockRes();

  await contactHandler(
    {
      method: 'POST',
      body: {
        name: 'Recruiter',
        email: 'recruiter@company.com',
        subject: 'Internship Inquiry',
        message: 'Hello Bipin, reaching out regarding an AI/ML internship role.',
      },
    },
    res
  );

  assert.equal(res.statusCode, 503);
  assert.match(res.body.detail, /RESEND_API_KEY/);
  process.env.RESEND_API_KEY = prevKey;
});

test('contact handler sends escaped HTML email via Resend and returns 200', async () => {
  const prevKey = process.env.RESEND_API_KEY;
  const prevTo = process.env.CONTACT_TO_EMAIL;
  const prevFetch = globalThis.fetch;

  process.env.RESEND_API_KEY = 're_test_mock_key';
  process.env.CONTACT_TO_EMAIL = 'pusuluribipin@gmail.com';

  let sentPayload = null;
  globalThis.fetch = async (url, init) => {
    assert.equal(url, 'https://api.resend.com/emails');
    sentPayload = JSON.parse(init.body);
    return {
      ok: true,
      status: 200,
      async json() {
        return { id: 'resend_mock_123' };
      },
    };
  };

  try {
    const res = createMockRes();
    await contactHandler(
      {
        method: 'POST',
        body: {
          name: 'Alex <Admin>',
          email: 'alex@example.com',
          subject: 'Portfolio Inquiry',
          message: 'Hi Bipin, <script>alert(1)</script> great portfolio!',
        },
      },
      res
    );

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.status, 'sent');
    assert.deepEqual(sentPayload.to, ['pusuluribipin@gmail.com']);
    assert.equal(sentPayload.reply_to, 'alex@example.com');
    assert.ok(!sentPayload.html.includes('<script>'));
    assert.ok(sentPayload.html.includes('&lt;script&gt;'));
  } finally {
    globalThis.fetch = prevFetch;
    process.env.RESEND_API_KEY = prevKey;
    process.env.CONTACT_TO_EMAIL = prevTo;
  }
});

test('contact handler handles Resend 403/500 failure with 502', async () => {
  const prevKey = process.env.RESEND_API_KEY;
  const prevFetch = globalThis.fetch;

  process.env.RESEND_API_KEY = 're_test_mock_key';
  globalThis.fetch = async () => ({
    ok: false,
    status: 403,
    async json() {
      return { message: 'Invalid API key' };
    },
  });

  try {
    const res = createMockRes();
    await contactHandler(
      {
        method: 'POST',
        body: {
          name: 'Recruiter',
          email: 'recruiter@company.com',
          subject: 'Internship Inquiry',
          message: 'Hello Bipin, testing provider failure status code.',
        },
      },
      res
    );

    assert.equal(res.statusCode, 502);
    assert.match(res.body.detail, /403/);
  } finally {
    globalThis.fetch = prevFetch;
    process.env.RESEND_API_KEY = prevKey;
  }
});
