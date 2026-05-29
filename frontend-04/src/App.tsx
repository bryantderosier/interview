import { CardList } from './components/CardList';
import { getCards } from './data/cards';

const cards = getCards();

export function App() {
  return (
    <main className="page-shell">
      <header>
        <p className="eyebrow">Frontend Coding Test</p>
        <h1>Manage cards</h1>
      </header>

      <CardList cards={cards} />
    </main>
  );
}
