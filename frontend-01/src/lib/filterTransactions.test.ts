import { describe, expect, it } from 'vitest';
import type { Transaction } from '../types';
import { filterTransactions } from './filterTransactions';

const transactions: Transaction[] = [
  {
    id: 'txn-1',
    postedAt: '2026-05-27',
    merchantName: 'Direct Deposit',
    category: 'Income',
    amountInCents: 10000,
    type: 'credit',
  },
  {
    id: 'txn-2',
    postedAt: '2026-05-26',
    merchantName: 'City Market',
    category: 'Groceries',
    amountInCents: -2500,
    type: 'debit',
  },
];

describe('filterTransactions', () => {
  it('returns every transaction when search is empty', () => {
    expect(filterTransactions(transactions, { searchTerm: '' })).toEqual(
      transactions,
    );
  });

  it('filters by merchant name without matching case', () => {
    expect(
      filterTransactions(transactions, { searchTerm: 'market' }),
    ).toEqual([transactions[1]]);
  });
});
