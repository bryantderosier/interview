import type { FastifyInstance } from 'fastify';
import { TransactionRepository } from '../repositories/transactionRepository.js';
import type { TransactionSummaryService } from '../services/transactionSummaryService.js';

interface RegisterTransactionRoutesOptions {
  transactionRepository: TransactionRepository;
  transactionSummaryService: TransactionSummaryService;
}

export async function registerTransactionRoutes(
  app: FastifyInstance,
  {
    transactionRepository,
    transactionSummaryService,
  }: RegisterTransactionRoutesOptions,
) {
  app.get('/transactions', async () => {
    return {
      transactions: transactionRepository.list(),
    };
  });

  app.get('/transactions/summary', async () => {
    return {
      summary: transactionSummaryService.getSummary(),
    };
  });
}
