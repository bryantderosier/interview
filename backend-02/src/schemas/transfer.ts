import { z } from 'zod';

export const createTransferSchema = z.object({
  fromAccountId: z.string().min(1),
  toAccountId: z.string().min(1),
  amountInCents: z.number().int().positive(),
  memo: z.string().max(80).optional(),
});

export const createdTransferSchema = z.object({
  id: z.string(),
  fromAccountId: z.string(),
  toAccountId: z.string(),
  amountInCents: z.number().int().positive(),
  memo: z.string().optional(),
  status: z.literal('created'),
});

export type CreateTransferInput = z.infer<typeof createTransferSchema>;
export type CreatedTransfer = z.infer<typeof createdTransferSchema>;
