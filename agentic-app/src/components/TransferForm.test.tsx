import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TransferForm } from './TransferForm';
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

describe('TransferForm', () => {
  it('keeps the submit button disabled until the transfer is valid', () => {
    render(<TransferForm accounts={accounts} onSubmit={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Schedule transfer' })).toBeDisabled();

    fireEvent.change(screen.getByLabelText('Amount'), { target: { value: '25.50' } });

    expect(screen.getByRole('button', { name: 'Schedule transfer' })).toBeEnabled();
  });

  it('submits a typed transfer payload with amount converted to cents', () => {
    const onSubmit = vi.fn();
    render(<TransferForm accounts={accounts} onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText('Amount'), { target: { value: '25.50' } });
    fireEvent.click(screen.getByRole('button', { name: 'Schedule transfer' }));

    expect(onSubmit).toHaveBeenCalledWith({
      amountCents: 2550,
      fromAccountId: 'checking-001',
      toAccountId: 'savings-001',
    });
  });

  it('shows a validation message when the amount exceeds the source balance', () => {
    render(<TransferForm accounts={accounts} onSubmit={vi.fn()} />);

    fireEvent.change(screen.getByLabelText('Amount'), { target: { value: '99999.99' } });

    expect(screen.getByText('Amount exceeds the available balance.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Schedule transfer' })).toBeDisabled();
  });
});
