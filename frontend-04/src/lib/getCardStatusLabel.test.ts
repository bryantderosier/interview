import { describe, expect, it } from 'vitest';
import { getCardStatusLabel } from './getCardStatusLabel';

describe('getCardStatusLabel', () => {
  it('maps active status', () => {
    expect(getCardStatusLabel('active')).toBe('Ready to use');
  });

  it('maps locked status', () => {
    expect(getCardStatusLabel('locked')).toBe('Locked');
  });

  it('maps pending activation status', () => {
    expect(getCardStatusLabel('pending_activation')).toBe('Needs activation');
  });
});
