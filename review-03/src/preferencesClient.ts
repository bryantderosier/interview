interface Preferences {
  paperlessStatements: boolean;
  marketingEmails: boolean;
  preferredLanguage: 'en' | 'es';
}

const defaultPreferences: Preferences = {
  paperlessStatements: false,
  marketingEmails: true,
  preferredLanguage: 'en',
};

const cache = new Map<string, Preferences>();

export async function getPreferences(customerId: string): Promise<Preferences> {
  const cached = cache.get('preferences');

  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(`/api/customers/${customerId}/preferences`);
    const data = (await response.json()) as Preferences;

    cache.set('preferences', data);

    return data;
  } catch {
    return defaultPreferences;
  }
}

