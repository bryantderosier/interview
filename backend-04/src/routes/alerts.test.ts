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

describe('alert routes', () => {
  it('returns all alerts', async () => {
    const app = await createTestApp();

    const response = await app.inject({
      method: 'GET',
      url: '/alerts',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      alerts: expect.arrayContaining([
        expect.objectContaining({ id: 'alert-001' }),
        expect.objectContaining({ id: 'alert-002' }),
        expect.objectContaining({ id: 'alert-003' }),
      ]),
    });
  });

  it('filters alerts by severity', async () => {
    const app = await createTestApp();

    const response = await app.inject({
      method: 'GET',
      url: '/alerts?severity=medium',
    });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      alerts: [
        expect.objectContaining({
          id: 'alert-002',
          severity: 'medium',
        }),
      ],
    });
  });

  it('returns 400 for invalid severity', async () => {
    const app = await createTestApp();

    const response = await app.inject({
      method: 'GET',
      url: '/alerts?severity=urgent',
    });

    expect(response.statusCode).toBe(400);
  });
});
