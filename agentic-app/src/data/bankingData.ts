import type { Account, BankingAlert } from '../types';

export function getAccounts(): Account[] {
  return [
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
}

export function getAlerts(): BankingAlert[] {
  return [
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
}
