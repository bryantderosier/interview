import { useState } from 'react';
import type { Account, TransferPayload } from '../types';

interface TransferFormProps {
  accounts: Account[];
  onSubmit: (payload: TransferPayload) => void;
}

export function TransferForm({ accounts, onSubmit }: TransferFormProps) {
  const [fromAccountId, setFromAccountId] = useState(accounts[0]?.id ?? '');
  const [toAccountId, setToAccountId] = useState(accounts[1]?.id ?? '');
  const [amount, setAmount] = useState('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSubmit({
      amountCents: Number(amount),
      fromAccountId,
      toAccountId,
    });
  }

  return (
    <form aria-labelledby="transfer-heading" className="card" onSubmit={handleSubmit}>
      <h2 id="transfer-heading">Schedule transfer</h2>

      <label htmlFor="fromAccount">From account</label>
      <select
        id="fromAccount"
        value={fromAccountId}
        onChange={(event) => setFromAccountId(event.target.value)}
      >
        {accounts.map((account) => (
          <option key={account.id} value={account.id}>
            {account.name}
          </option>
        ))}
      </select>

      <label htmlFor="toAccount">To account</label>
      <select
        id="toAccount"
        value={toAccountId}
        onChange={(event) => setToAccountId(event.target.value)}
      >
        {accounts.map((account) => (
          <option key={account.id} value={account.id}>
            {account.name}
          </option>
        ))}
      </select>

      <label htmlFor="amount">Amount</label>
      <input
        id="amount"
        inputMode="decimal"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
      />

      <button type="submit">Schedule transfer</button>
    </form>
  );
}
