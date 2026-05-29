import Fastify from 'fastify';
import { registerHealthRoutes } from './routes/health.js';
import { registerTransferRoutes } from './routes/transfers.js';
import { TransferService } from './services/transferService.js';

export async function buildApp() {
  const app = Fastify({
    logger: false,
  });

  const transferService = new TransferService();

  await app.register(registerHealthRoutes);
  await app.register(registerTransferRoutes, { transferService });

  app.setErrorHandler((error, request, reply) => {
    request.log.error(error);
    return reply.code(500).send({ message: 'Internal server error' });
  });

  return app;
}
