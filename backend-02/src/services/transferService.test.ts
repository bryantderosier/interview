import { describe, expect, it } from 'vitest';
import { TransferService } from './transferService.js';

const baseTransfer = {
  fromAccountId: 'acct-from',
  toAccountId: 'acct-to',
  amountInCents: 100000,
};

describe('TransferService', () => {
  it('approves transfers at the daily limit', () => {
    const service = new TransferService();

    expect(service.createTransfer(baseTransfer)).toEqual({
      status: 'approved',
      transfer: expect.objectContaining({
        amountInCents: 100000,
        status: 'created',
      }),
    });
  });

  it('rejects transfers above the daily limit', () => {
    const service = new TransferService();

    expect(
      service.createTransfer({ ...baseTransfer, amountInCents: 100001 }),
    ).toEqual({
      status: 'rejected',
      message: 'Transfer amount exceeds the daily limit.',
    });
  });
});
