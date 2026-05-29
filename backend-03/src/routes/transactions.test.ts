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

describe('transaction routes', () => {
  it('lists transactions', async () => {
    const app = await createTestApp();

    const response = await app.inject({
      method: 'GET',
      url: '/transactions',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      transactions: expect.arrayContaining([
        expect.objectContaining({ id: 'txn-001' }),
      ]),
    });
  });

  it('returns transaction summary totals', async () => {
    const app = await createTestApp();

    const response = await app.inject({
      method: 'GET',
      url: '/transactions/summary',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      summary: {
        creditTotalInCents: 251500,
        debitTotalInCents: 128421,
        netTotalInCents: 123079,
      },
    });
  });
});
