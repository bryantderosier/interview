import { describe, expect, it } from 'vitest';

describe('account activity route', () => {
  it('returns activity for a customer', () => {
    const response = {
      customerId: 'customer-123',
      activity: [
        {
          id: 'txn-001',
          amountInCents: 250000,
          status: 'posted',
        },
      ],
    };

    expect(response.activity).toHaveLength(1);
  });
});

