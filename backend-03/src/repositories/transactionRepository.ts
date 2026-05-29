import type { Transaction } from '../schemas/transaction.js';

const transactions: Transaction[] = [
  {
    id: 'txn-001',
    description: 'Direct Deposit',
    amountInCents: 250000,
    type: 'credit',
  },
  {
    id: 'txn-002',
    description: 'Rewards Credit',
    amountInCents: 1500,
    type: 'credit',
  },
  {
    id: 'txn-003',
    description: 'Rent Payment',
    amountInCents: 120000,
    type: 'debit',
  },
  {
    id: 'txn-004',
    description: 'Grocery Store',
    amountInCents: 8421,
    type: 'debit',
  },
];

export class TransactionRepository {
  list(): Transaction[] {
    return [...transactions];
  }
}
