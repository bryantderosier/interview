import Fastify from 'fastify';
import { AlertRepository } from './repositories/alertRepository.js';
import { registerAlertRoutes } from './routes/alerts.js';
import { registerHealthRoutes } from './routes/health.js';
import { AlertService } from './services/alertService.js';

export async function buildApp() {
  const app = Fastify({
    logger: false,
  });

  const alertRepository = new AlertRepository();
  const alertService = new AlertService(alertRepository);

  await app.register(registerHealthRoutes);
  await app.register(registerAlertRoutes, { alertService });

  app.setErrorHandler((error, request, reply) => {
    request.log.error(error);
    return reply.code(500).send({ message: 'Internal server error' });
  });

  return app;
}
