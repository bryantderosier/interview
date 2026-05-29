import { z } from 'zod';

export const payeeStatusSchema = z.enum(['active', 'inactive']);

export const payeeSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  category: z.string().min(1),
  accountLastFour: z.string().regex(/^\d{4}$/),
  status: payeeStatusSchema,
});

export const createPayeeSchema = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  accountLastFour: z.string().regex(/^\d{4}$/),
  status: payeeStatusSchema.optional(),
});

export const listPayeesQuerySchema = z.object({
  search: z.string().optional(),
  status: payeeStatusSchema.optional(),
});

export const payeeParamsSchema = z.object({
  id: z.string().min(1),
});

export type PayeeStatus = z.infer<typeof payeeStatusSchema>;
export type Payee = z.infer<typeof payeeSchema>;
export type CreatePayeeInput = z.infer<typeof createPayeeSchema>;
export type ListPayeesQuery = z.infer<typeof listPayeesQuerySchema>;
export type PayeeParams = z.infer<typeof payeeParamsSchema>;
