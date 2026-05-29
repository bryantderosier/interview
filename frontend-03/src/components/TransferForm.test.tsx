import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TransferForm } from './TransferForm';

describe('TransferForm', () => {
  it('submits the amount in cents', () => {
    const onCreateTransfer = vi.fn();
    render(<TransferForm onCreateTransfer={onCreateTransfer} />);

    fireEvent.change(screen.getByRole('textbox', { name: /amount/i }), {
      target: { value: '25.50' },
    });
    fireEvent.click(screen.getByRole('button', { name: /create transfer/i }));

    expect(onCreateTransfer).toHaveBeenCalledWith(
      expect.objectContaining({ amountInCents: 2550 }),
    );
  });

  it('shows an error for invalid amounts', () => {
    const onCreateTransfer = vi.fn();
    render(<TransferForm onCreateTransfer={onCreateTransfer} />);

    fireEvent.click(screen.getByRole('button', { name: /create transfer/i }));

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Enter a valid transfer amount.',
    );
    expect(onCreateTransfer).not.toHaveBeenCalled();
  });
});
