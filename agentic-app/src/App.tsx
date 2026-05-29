import { useState } from 'react';
import { AccountSummary } from './components/AccountSummary';
import { AlertList } from './components/AlertList';
import { TransferForm } from './components/TransferForm';
import { getAccounts, getAlerts } from './data/bankingData';
import type { TransferPayload } from './types';

const accounts = getAccounts();

export function App() {
  const [alerts, setAlerts] = useState(getAlerts);
  const [lastTransfer, setLastTransfer] = useState<TransferPayload | undefined>();

  function handleMarkRead(alertId: string) {
    setAlerts((currentAlerts) =>
      currentAlerts.map((alert) =>
        alert.id === alertId ? { ...alert, read: true } : alert,
      ),
    );
  }

  return (
    <main className="page-shell">
      <header>
        <p className="eyebrow">Agentic Coding Interview</p>
        <h1>Banking dashboard</h1>
        <p>
          Use an AI coding agent to implement the assigned feature, then review
          the generated code before applying it.
        </p>
      </header>

      <AccountSummary accounts={accounts} />
      <TransferForm accounts={accounts} onSubmit={setLastTransfer} />
      <AlertList alerts={alerts} onMarkRead={handleMarkRead} />

      {lastTransfer ? (
        <p role="status">
          Transfer scheduled for {lastTransfer.amountCents} cents.
        </p>
      ) : null}
    </main>
  );
}
