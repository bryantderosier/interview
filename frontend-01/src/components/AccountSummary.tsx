import type { Account } from '../types';
import { formatCurrency } from '../lib/formatCurrency';

interface AccountSummaryProps {
  account: Account;
}

export function AccountSummary({ account }: AccountSummaryProps) {
  return (
    <section className="card" aria-labelledby="account-summary-heading">
      <p className="eyebrow">Account</p>
      <h2 id="account-summary-heading">{account.displayName}</h2>
      <p className="muted">Account ending in {account.lastFour}</p>
      <p className="balance" aria-label="Current balance">
        {formatCurrency(account.balanceInCents)}
      </p>
    </section>
  );
}
