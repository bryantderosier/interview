import { cardSchema, type Card } from '../types';

const cardsResponse = [
  {
    id: 'card-001',
    nickname: 'Everyday Debit',
    lastFour: '4821',
    status: 'active',
  },
  {
    id: 'card-002',
    nickname: 'Travel Debit',
    lastFour: '1104',
    status: 'locked',
  },
  {
    id: 'card-003',
    nickname: 'New Debit',
    lastFour: '9088',
    status: 'pending_activation',
  },
];

export function getCards(): Card[] {
  return cardSchema.array().parse(cardsResponse);
}
