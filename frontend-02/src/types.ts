import { z } from 'zod';

export const accountSchema = z.object({
  id: z.string(),
  displayName: z.string(),
  lastFour: z.string().length(4),
  balanceInCents: z.number().int(),
});

export type Account = z.infer<typeof accountSchema>;
