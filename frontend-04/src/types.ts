import { z } from 'zod';

export const cardStatusSchema = z.enum([
  'active',
  'locked',
  'pending_activation',
]);

export const cardSchema = z.object({
  id: z.string(),
  nickname: z.string(),
  lastFour: z.string().length(4),
  status: cardStatusSchema,
});

export type CardStatus = z.infer<typeof cardStatusSchema>;
export type Card = z.infer<typeof cardSchema>;
