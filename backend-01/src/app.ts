import Fastify from 'fastify';
import { PayeeRepository } from './repositories/payeeRepository.js';
import { registerHealthRoutes } from './routes/health.js';
import { registerPayeeRoutes } from './routes/payees.js';
import { PayeeService } from './services/payeeService.js';

export async function buildApp() {
  const app = Fastify({
    logger: false,
  });

  const payeeRepository = new PayeeRepository();
  const payeeService = new PayeeService(payeeRepository);

  await app.register(registerHealthRoutes);
  await app.register(registerPayeeRoutes, { payeeService });

  app.setErrorHandler((error, request, reply) => {
    request.log.error(error);
    return reply.code(500).send({ message: 'Internal server error' });
  });

  return app;
}
