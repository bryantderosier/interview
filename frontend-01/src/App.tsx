import { useMemo, useState } from 'react';
import { AccountSummary } from './components/AccountSummary';
import { TransactionFilters } from './components/TransactionFilters';
import { TransactionList } from './components/TransactionList';
import { getAccount } from './data/account';
import { filterTransactions } from './lib/filterTransactions';

const account = getAccount();

export function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const transactions = useMemo(
    () =>
      filterTransactions(account.transactions, {
        searchTerm,
      }),
    [searchTerm],
  );

  return (
    <main className="page-shell">
      <header>
        <p className="eyebrow">Frontend Coding Test</p>
        <h1>Account activity</h1>
      </header>

      <AccountSummary account={account} />
      <TransactionFilters
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
      />
      <TransactionList transactions={transactions} />
    </main>
  );
}
