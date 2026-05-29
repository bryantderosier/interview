import { formatCurrency } from '../lib/formatCurrency';
import type { Transaction } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
}

export function TransactionList({ transactions }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <section className="card empty-state" aria-live="polite">
        <h2>No transactions found</h2>
        <p>Try a different search or transaction type.</p>
      </section>
    );
  }

  return (
    <section className="card" aria-labelledby="transactions-heading">
      <h2 id="transactions-heading">Recent transactions</h2>
      <ul className="transaction-list">
        {transactions.map((transaction) => (
          <li key={transaction.id} className="transaction-row">
            <div>
              <p className="merchant">{transaction.merchantName}</p>
              <p className="muted">
                {transaction.category} · {transaction.postedAt}
              </p>
            </div>
            <p className={`amount ${transaction.type}`}>
              {formatCurrency(transaction.amountInCents)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
