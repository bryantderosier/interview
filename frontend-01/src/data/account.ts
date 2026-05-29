import { accountSchema, type Account } from '../types';

const accountResponse = {
  id: 'acct-001',
  displayName: 'Everyday Checking',
  lastFour: '4821',
  balanceInCents: 243755,
  transactions: [
    {
      id: 'txn-001',
      postedAt: '2026-05-27',
      merchantName: 'Direct Deposit',
      category: 'Income',
      amountInCents: 275000,
      type: 'credit',
    },
    {
      id: 'txn-002',
      postedAt: '2026-05-26',
      merchantName: 'City Market',
      category: 'Groceries',
      amountInCents: -8421,
      type: 'debit',
    },
    {
      id: 'txn-003',
      postedAt: '2026-05-25',
      merchantName: 'Green Utilities',
      category: 'Bills',
      amountInCents: -13218,
      type: 'debit',
    },
    {
      id: 'txn-004',
      postedAt: '2026-05-24',
      merchantName: 'Coffee Corner',
      category: 'Dining',
      amountInCents: -642,
      type: 'debit',
    },
    {
      id: 'txn-005',
      postedAt: '2026-05-23',
      merchantName: 'Rewards Credit',
      category: 'Rewards',
      amountInCents: 2500,
      type: 'credit',
    },
  ],
};

export function getAccount(): Account {
  return accountSchema.parse(accountResponse);
}
