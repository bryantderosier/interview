import { describe, expect, it } from 'vitest';
import { formatCurrency } from './formatCurrency';

describe('formatCurrency', () => {
  it('formats positive cents as USD', () => {
    expect(formatCurrency(243755)).toBe('$2,437.55');
  });

  it('formats negative cents as USD', () => {
    expect(formatCurrency(-8421)).toBe('-$84.21');
  });
});
