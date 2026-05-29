import type { FastifyInstance } from 'fastify';
import { listAlertsQuerySchema } from '../schemas/alert.js';
import type { AlertService } from '../services/alertService.js';

interface RegisterAlertRoutesOptions {
  alertService: AlertService;
}

export async function registerAlertRoutes(
  app: FastifyInstance,
  { alertService }: RegisterAlertRoutesOptions,
) {
  app.get('/alerts', async (request, reply) => {
    const result = listAlertsQuerySchema.safeParse(request.query);

    if (!result.success) {
      return reply.code(400).send({ message: 'Invalid alert query' });
    }

    return {
      alerts: alertService.listAlerts(result.data),
    };
  });
}
