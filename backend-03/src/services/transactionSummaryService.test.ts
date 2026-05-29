import { describe, expect, it } from 'vitest';
import { TransactionRepository } from '../repositories/transactionRepository.js';
import { TransactionSummaryService } from './transactionSummaryService.js';

describe('TransactionSummaryService', () => {
  it('summarizes credit, debit, and net totals', () => {
    const service = new TransactionSummaryService(new TransactionRepository());

    expect(service.getSummary()).toEqual({
      creditTotalInCents: 251500,
      debitTotalInCents: 128421,
      netTotalInCents: 123079,
    });
  });
});
