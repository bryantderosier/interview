import { z } from 'zod';

export const alertSeveritySchema = z.enum(['low', 'medium', 'high']);

export const alertSchema = z.object({
  id: z.string(),
  title: z.string(),
  severity: alertSeveritySchema,
});

export const listAlertsQuerySchema = z.object({
  severity: alertSeveritySchema.optional(),
});

export type AlertSeverity = z.infer<typeof alertSeveritySchema>;
export type CustomerAlert = z.infer<typeof alertSchema>;
export type ListAlertsQuery = z.infer<typeof listAlertsQuerySchema>;
