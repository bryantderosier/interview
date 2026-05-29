import type { Transaction } from '../types';

interface FilterTransactionsOptions {
  searchTerm: string;
}

export function filterTransactions(
  transactions: Transaction[],
  options: FilterTransactionsOptions,
): Transaction[] {
  // TODO: Return only transactions whose merchant name matches the search term.
  return transactions;
}
