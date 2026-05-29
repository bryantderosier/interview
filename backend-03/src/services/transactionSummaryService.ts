import type { TransactionSummary } from '../schemas/transaction.js';
import { TransactionRepository } from '../repositories/transactionRepository.js';

export class TransactionSummaryService {
  constructor(private readonly transactionRepository: TransactionRepository) {}

  getSummary(): TransactionSummary {
    const transactions = this.transactionRepository.list();

    // TODO: Calculate credit, debit, and net totals from transactions.
    void transactions;
    return {
      creditTotalInCents: 0,
      debitTotalInCents: 0,
      netTotalInCents: 0,
    };
  }
}
