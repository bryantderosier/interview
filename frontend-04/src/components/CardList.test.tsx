import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CardList } from './CardList';
import type { Card } from '../types';

const cards: Card[] = [
  {
    id: 'card-001',
    nickname: 'Everyday Debit',
    lastFour: '4821',
    status: 'active',
  },
];

describe('CardList', () => {
  it('renders customer-friendly status labels', () => {
    render(<CardList cards={cards} />);

    expect(screen.getByText('Everyday Debit')).toBeInTheDocument();
    expect(screen.getByText('Ready to use')).toBeInTheDocument();
  });
});
