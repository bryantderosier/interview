import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TransferForm } from './TransferForm';

const accounts = [
  {
    id: 'checking',
    name: 'Everyday Checking',
    balanceInCents: 12500,
  },
];

describe('TransferForm', () => {
  it('renders submit button', () => {
    render(<TransferForm accounts={accounts} onSubmit={vi.fn()} />);

    expect(
      screen.getByRole('button', { name: /submit transfer/i }),
    ).toBeInTheDocument();
  });
});

