import type {
  CreatePayeeInput,
  Payee,
} from '../schemas/payee.js';
import { PayeeRepository } from '../repositories/payeeRepository.js';

export class PayeeService {
  constructor(private readonly payeeRepository: PayeeRepository) {}

  listPayees(): Payee[] {
    return this.payeeRepository.list();
  }

  getPayee(id: string): Payee | undefined {
    // TODO: Return the payee with the matching id.
    return undefined;
  }

  createPayee(input: CreatePayeeInput): Payee {
    const nextPayee: Payee = {
      id: `payee-${crypto.randomUUID()}`,
      name: input.name,
      category: input.category,
      accountLastFour: input.accountLastFour,
      status: input.status ?? 'active',
    };

    return this.payeeRepository.create(nextPayee);
  }
}
