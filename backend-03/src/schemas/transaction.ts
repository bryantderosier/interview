import { z } from 'zod';

export const transactionSchema = z.object({
  id: z.string(),
  description: z.string(),
  amountInCents: z.number().int().positive(),
  type: z.enum(['credit', 'debit']),
});

export const transactionSummarySchema = z.object({
  creditTotalInCents: z.number().int().nonnegative(),
  debitTotalInCents: z.number().int().nonnegative(),
  netTotalInCents: z.number().int(),
});

export type Transaction = z.infer<typeof transactionSchema>;
export type TransactionSummary = z.infer<typeof transactionSummarySchema>;
