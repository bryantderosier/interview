import type { Payee } from '../schemas/payee.js';

const initialPayees: Payee[] = [
  {
    id: 'payee-001',
    name: 'Oak Street Rent',
    category: 'Housing',
    accountLastFour: '1042',
    status: 'active',
  },
  {
    id: 'payee-002',
    name: 'Electric Utility',
    category: 'Bills',
    accountLastFour: '7782',
    status: 'active',
  },
  {
    id: 'payee-003',
    name: 'Old Gym',
    category: 'Fitness',
    accountLastFour: '4099',
    status: 'inactive',
  },
];

export class PayeeRepository {
  private payees: Payee[];

  constructor(seedPayees: Payee[] = initialPayees) {
    this.payees = [...seedPayees];
  }

  list(): Payee[] {
    return [...this.payees];
  }

  findById(id: string): Payee | undefined {
    return this.payees.find((payee) => payee.id === id);
  }

  create(payee: Payee): Payee {
    this.payees.push(payee);
    return payee;
  }
}
