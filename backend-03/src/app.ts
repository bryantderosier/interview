import Fastify from 'fastify';
import { TransactionRepository } from './repositories/transactionRepository.js';
import { registerHealthRoutes } from './routes/health.js';
import { registerTransactionRoutes } from './routes/transactions.js';
import { TransactionSummaryService } from './services/transactionSummaryService.js';

export async function buildApp() {
  const app = Fastify({
    logger: false,
  });

  const transactionRepository = new TransactionRepository();
  const transactionSummaryService = new TransactionSummaryService(
    transactionRepository,
  );

  await app.register(registerHealthRoutes);
  await app.register(registerTransactionRoutes, {
    transactionRepository,
    transactionSummaryService,
  });

  app.setErrorHandler((error, request, reply) => {
    request.log.error(error);
    return reply.code(500).send({ message: 'Internal server error' });
  });

  return app;
}
