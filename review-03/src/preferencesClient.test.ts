import { describe, expect, it, vi } from 'vitest';
import { getPreferences } from './preferencesClient';

describe('getPreferences', () => {
  it('returns preferences from the API', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        json: async () => ({
          paperlessStatements: true,
          marketingEmails: false,
          preferredLanguage: 'en',
        }),
      }),
    );

    await expect(getPreferences('customer-123')).resolves.toEqual({
      paperlessStatements: true,
      marketingEmails: false,
      preferredLanguage: 'en',
    });
  });
});

