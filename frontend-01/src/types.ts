import { z } from 'zod';

export const transactionTypeSchema = z.enum(['credit', 'debit']);

export const transactionSchema = z.object({
  id: z.string(),
  postedAt: z.string(),
  merchantName: z.string(),
  category: z.string(),
  amountInCents: z.number().int(),
  type: transactionTypeSchema,
});

export const accountSchema = z.object({
  id: z.string(),
  displayName: z.string(),
  lastFour: z.string().length(4),
  balanceInCents: z.number().int(),
  transactions: z.array(transactionSchema),
});

export type TransactionType = z.infer<typeof transactionTypeSchema>;
export type Transaction = z.infer<typeof transactionSchema>;
export type Account = z.infer<typeof accountSchema>;
