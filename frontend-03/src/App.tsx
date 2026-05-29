import { TransferForm } from './components/TransferForm';

export function App() {
  return (
    <main className="page-shell">
      <header>
        <p className="eyebrow">Frontend Coding Test</p>
        <h1>New transfer</h1>
      </header>

      <TransferForm onCreateTransfer={console.info} />
    </main>
  );
}
