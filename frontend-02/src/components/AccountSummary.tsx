import { formatCurrency } from '../lib/formatCurrency';
import type { Account } from '../types';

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
      {/* TODO: Show the low balance warning when balanceInCents is below 10000. */}
    </section>
  );
}
