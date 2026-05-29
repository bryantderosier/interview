import { z } from 'zod';

export const transferDraftSchema = z.object({
  fromAccountId: z.string().min(1),
  toAccountId: z.string().min(1),
  amountInCents: z.number().int().positive(),
});

export type TransferDraft = z.infer<typeof transferDraftSchema>;
