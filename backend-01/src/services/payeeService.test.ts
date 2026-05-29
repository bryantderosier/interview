import { describe, expect, it } from 'vitest';
import { PayeeRepository } from '../repositories/payeeRepository.js';
import { PayeeService } from './payeeService.js';

function createService() {
  return new PayeeService(new PayeeRepository());
}

describe('PayeeService', () => {
  it('lists seeded payees', () => {
    const service = createService();

    expect(service.listPayees()).toEqual([
      expect.objectContaining({ id: 'payee-001' }),
      expect.objectContaining({ id: 'payee-002' }),
      expect.objectContaining({ id: 'payee-003' }),
    ]);
  });

  it('returns a payee by id', () => {
    const service = createService();

    expect(service.getPayee('payee-001')).toEqual(
      expect.objectContaining({ name: 'Oak Street Rent' }),
    );
  });

  it('defaults new payees to active', () => {
    const service = createService();

    const payee = service.createPayee({
      name: 'Water Utility',
      category: 'Bills',
      accountLastFour: '4567',
    });

    expect(payee.status).toBe('active');
  });
});
