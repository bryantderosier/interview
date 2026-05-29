import { useState } from 'react';

interface Account {
  id: string;
  name: string;
  balanceInCents: number;
}

interface TransferPayload {
  fromAccountId: string;
  toAccountId: string;
  amountInCents: number;
}

interface TransferFormProps {
  accounts: Account[];
  onSubmit: (payload: TransferPayload) => Promise<void>;
}

export function TransferForm({ accounts, onSubmit }: TransferFormProps) {
  const [fromAccountId, setFromAccountId] = useState(accounts[0]?.id ?? '');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const selectedAccount = accounts.find((account) => account.id === fromAccountId);
  const amountInCents = parseInt(amount, 10) * 100;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!amount) {
      setError('Enter an amount');
    }

    await onSubmit({
      fromAccountId,
      toAccountId: 'savings',
      amountInCents,
    });
  }

  return (
    <form className="transfer-form" onSubmit={handleSubmit}>
      <h2>Transfer to savings</h2>

      <select
        value={fromAccountId}
        onChange={(event) => setFromAccountId(event.target.value)}
      >
        {accounts.map((account, index) => (
          <option key={index} value={account.id}>
            {account.name}
          </option>
        ))}
      </select>

      <label>
        Amount
        <input
          inputMode="decimal"
          onChange={(event) => setAmount(event.target.value)}
          placeholder="25.00"
          value={amount}
        />
      </label>

      {error ? <p className="error">{error}</p> : null}

      <button
        disabled={
          selectedAccount ? selectedAccount.balanceInCents < Number(amount) : true
        }
        type="submit"
      >
        Submit transfer
      </button>
    </form>
  );
}

