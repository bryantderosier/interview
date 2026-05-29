import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AlertList } from './AlertList';
import type { BankingAlert } from '../types';

const alerts: BankingAlert[] = [
  {
    id: 'alert-001',
    title: 'Large deposit received',
    message: 'A deposit over $1,000 posted to Everyday Checking.',
    read: false,
  },
  {
    id: 'alert-002',
    title: 'Statement ready',
    message: 'Your May statement is available.',
    read: true,
  },
  {
    id: 'alert-003',
    title: 'Travel notice expiring',
    message: 'Your travel notice expires tomorrow.',
    read: false,
  },
];

describe('AlertList', () => {
  it('shows the unread alert count in the heading', () => {
    render(<AlertList alerts={alerts} onMarkRead={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'Alerts (2 unread)' })).toBeInTheDocument();
  });

  it('filters to unread alerts when the unread filter is selected', () => {
    render(<AlertList alerts={alerts} onMarkRead={vi.fn()} />);

    fireEvent.click(screen.getByRole('button', { name: 'Unread' }));

    expect(screen.getByText('Large deposit received')).toBeInTheDocument();
    expect(screen.queryByText('Statement ready')).not.toBeInTheDocument();
    expect(screen.getByText('Travel notice expiring')).toBeInTheDocument();
  });

  it('calls back with the alert id when marking an unread alert as read', () => {
    const onMarkRead = vi.fn();
    render(<AlertList alerts={alerts} onMarkRead={onMarkRead} />);

    fireEvent.click(screen.getAllByRole('button', { name: 'Mark read' })[0] as HTMLElement);

    expect(onMarkRead).toHaveBeenCalledWith('alert-001');
  });
});
