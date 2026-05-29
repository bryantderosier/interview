import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AccountSummary } from './AccountSummary';
import type { Account } from '../types';

const baseAccount: Account = {
  id: 'acct-test',
  displayName: 'Everyday Checking',
  lastFour: '4821',
  balanceInCents: 12500,
};

describe('AccountSummary', () => {
  it('does not show the warning when balance is at least one hundred dollars', () => {
    render(<AccountSummary account={baseAccount} />);

    expect(
      screen.queryByText('Low balance: consider transferring funds.'),
    ).not.toBeInTheDocument();
  });

  it('shows a status warning when balance is below one hundred dollars', () => {
    render(
      <AccountSummary account={{ ...baseAccount, balanceInCents: 8750 }} />,
    );

    expect(screen.getByRole('status')).toHaveTextContent(
      'Low balance: consider transferring funds.',
    );
  });
});
