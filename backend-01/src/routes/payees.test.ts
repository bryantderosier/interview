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

describe('payee routes', () => {
  it('lists payees', async () => {
    const app = await createTestApp();

    const response = await app.inject({
      method: 'GET',
      url: '/payees',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      payees: expect.arrayContaining([
        expect.objectContaining({ id: 'payee-001' }),
      ]),
    });
  });

  it('returns a payee by id', async () => {
    const app = await createTestApp();

    const response = await app.inject({
      method: 'GET',
      url: '/payees/payee-001',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      payee: expect.objectContaining({ name: 'Oak Street Rent' }),
    });
  });

  it('returns 404 for a missing payee', async () => {
    const app = await createTestApp();

    const response = await app.inject({
      method: 'GET',
      url: '/payees/missing',
    });

    expect(response.statusCode).toBe(404);
  });

  it('returns 400 for invalid create input', async () => {
    const app = await createTestApp();

    const response = await app.inject({
      method: 'POST',
      url: '/payees',
      payload: {
        name: '',
        category: 'Bills',
        accountLastFour: 'abc',
      },
    });

    expect(response.statusCode).toBe(400);
  });
});
