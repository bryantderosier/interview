import { AccountSummary } from './components/AccountSummary';
import { getAccount } from './data/account';

const account = getAccount();

export function App() {
  return (
    <main className="page-shell">
      <header>
        <p className="eyebrow">Frontend Coding Test</p>
        <h1>Account overview</h1>
      </header>

      <AccountSummary account={account} />
    </main>
  );
}
