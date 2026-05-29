import { formatCurrency } from '../formatCurrency';
import type { Account } from '../types';

interface AccountSummaryProps {
  accounts: Account[];
}

export function AccountSummary({ accounts }: AccountSummaryProps) {
  return (
    <section aria-labelledby="account-summary-heading" className="card">
      <h2 id="account-summary-heading">Accounts</h2>

      <ul className="stack">
        {accounts.map((account) => (
          <li key={account.id} className="row">
            <span>
              <strong>{account.name}</strong>
              <span className="muted">{account.type}</span>
            </span>
            <span>{formatCurrency(account.availableBalanceCents)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
