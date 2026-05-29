import type { CreatedTransfer, CreateTransferInput } from '../schemas/transfer.js';

export type TransferDecision =
  | { status: 'approved'; transfer: CreatedTransfer }
  | { status: 'rejected'; message: string };

export class TransferService {
  createTransfer(input: CreateTransferInput): TransferDecision {
    // TODO: Reject transfer amounts greater than 100000 cents.
    return {
      status: 'approved',
      transfer: {
        id: `transfer-${crypto.randomUUID()}`,
        fromAccountId: input.fromAccountId,
        toAccountId: input.toAccountId,
        amountInCents: input.amountInCents,
        memo: input.memo,
        status: 'created',
      },
    };
  }
}
