import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AccountSummary } from './AccountSummary';
import type { Account } from '../types';

const accounts: Account[] = [
  {
    id: 'checking-001',
    name: 'Everyday Checking',
    type: 'checking',
    availableBalanceCents: 124050,
  },
  {
    id: 'savings-001',
    name: 'Emergency Savings',
    type: 'savings',
    availableBalanceCents: 400000,
  },
];

describe('AccountSummary', () => {
  it('shows the total available balance across all accounts', () => {
    render(<AccountSummary accounts={accounts} />);

    expect(screen.getByText('Total available')).toBeInTheDocument();
    expect(screen.getByText('$5,240.50')).toBeInTheDocument();
  });

  it('labels each account with a customer-friendly account type', () => {
    render(<AccountSummary accounts={accounts} />);

    const checkingRow = screen.getByText('Everyday Checking').closest('li');
    const savingsRow = screen.getByText('Emergency Savings').closest('li');

    expect(checkingRow).not.toBeNull();
    expect(savingsRow).not.toBeNull();
    expect(within(checkingRow as HTMLElement).getByText('Checking')).toBeInTheDocument();
    expect(within(savingsRow as HTMLElement).getByText('Savings')).toBeInTheDocument();
  });
});
