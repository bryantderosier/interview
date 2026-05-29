import type { CustomerAlert } from '../schemas/alert.js';

const alerts: CustomerAlert[] = [
  {
    id: 'alert-001',
    title: 'New statement available',
    severity: 'low',
  },
  {
    id: 'alert-002',
    title: 'Large debit card purchase',
    severity: 'medium',
  },
  {
    id: 'alert-003',
    title: 'Account locked',
    severity: 'high',
  },
];

export class AlertRepository {
  list(): CustomerAlert[] {
    return [...alerts];
  }
}
