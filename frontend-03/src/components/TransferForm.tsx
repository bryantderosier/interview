import { useState } from 'react';
import { parseTransferAmount } from '../lib/parseTransferAmount';
import { transferDraftSchema, type TransferDraft } from '../types';

interface TransferFormProps {
  onCreateTransfer: (transfer: TransferDraft) => void;
}

export function TransferForm({ onCreateTransfer }: TransferFormProps) {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | undefined>();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const amountInCents = parseTransferAmount(amount);

    if (!amountInCents) {
      setError('Enter a valid transfer amount.');
      return;
    }

    setError(undefined);
    onCreateTransfer(
      transferDraftSchema.parse({
        fromAccountId: 'checking',
        toAccountId: 'savings',
        amountInCents,
      }),
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Transfer money</h2>
      <label>
        Amount
        <input
          inputMode="decimal"
          onChange={(event) => setAmount(event.target.value)}
          placeholder="25.00"
          value={amount}
        />
      </label>
      {error ? (
        <p className="error" role="alert">
          {error}
        </p>
      ) : null}
      <button type="submit">Create transfer</button>
    </form>
  );
}
