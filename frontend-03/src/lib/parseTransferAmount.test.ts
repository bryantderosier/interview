import { describe, expect, it } from 'vitest';
import { parseTransferAmount } from './parseTransferAmount';

describe('parseTransferAmount', () => {
  it('converts dollars and cents to cents', () => {
    expect(parseTransferAmount('25.50')).toBe(2550);
  });

  it('converts whole dollars to cents', () => {
    expect(parseTransferAmount('25')).toBe(2500);
  });

  it('returns undefined for invalid amounts', () => {
    expect(parseTransferAmount('')).toBeUndefined();
    expect(parseTransferAmount('abc')).toBeUndefined();
    expect(parseTransferAmount('-1')).toBeUndefined();
  });
});
