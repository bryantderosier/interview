import { getCardStatusLabel } from '../lib/getCardStatusLabel';
import type { Card } from '../types';

interface CardListProps {
  cards: Card[];
}

export function CardList({ cards }: CardListProps) {
  return (
    <section className="card" aria-labelledby="cards-heading">
      <h2 id="cards-heading">Debit cards</h2>
      <ul className="card-list">
        {cards.map((card) => (
          <li key={card.id} className="card-row">
            <div>
              <p className="card-name">{card.nickname}</p>
              <p className="muted">Card ending in {card.lastFour}</p>
            </div>
            <span className="status-badge">{getCardStatusLabel(card.status)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
