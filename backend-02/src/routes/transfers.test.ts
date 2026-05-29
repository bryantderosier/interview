import { afterEach, describe, expect, it } from 'vitest';
import { buildApp } from '../app.js';

const apps: Array<Awaited<ReturnType<typeof buildApp>>> = [];

async function createTestApp() {
  const app = await buildApp();
  apps.push(app);
  return app;
}

afterEach(async () => {
  await Promise.all(apps.splice(0).map((app) => app.close()));
});

describe('transfer routes', () => {
  it('creates transfers at the daily limit', async () => {
    const app = await createTestApp();

    const response = await app.inject({
      method: 'POST',
      url: '/transfers',
      payload: {
        fromAccountId: 'acct-from',
        toAccountId: 'acct-to',
        amountInCents: 100000,
      },
    });

    expect(response.statusCode).toBe(201);
    expect(response.json()).toEqual({
      transfer: expect.objectContaining({
        amountInCents: 100000,
        status: 'created',
      }),
    });
  });

  it('returns 422 for transfers above the daily limit', async () => {
    const app = await createTestApp();

    const response = await app.inject({
      method: 'POST',
      url: '/transfers',
      payload: {
        fromAccountId: 'acct-from',
        toAccountId: 'acct-to',
        amountInCents: 100001,
      },
    });

    expect(response.statusCode).toBe(422);
    expect(response.json()).toEqual({
      message: 'Transfer amount exceeds the daily limit.',
    });
  });
});
