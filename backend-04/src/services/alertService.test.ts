import { describe, expect, it } from 'vitest';
import { AlertRepository } from '../repositories/alertRepository.js';
import { AlertService } from './alertService.js';

function createService() {
  return new AlertService(new AlertRepository());
}

describe('AlertService', () => {
  it('returns all alerts when severity is not provided', () => {
    const service = createService();

    expect(service.listAlerts({})).toHaveLength(3);
  });

  it('filters alerts by severity', () => {
    const service = createService();

    expect(service.listAlerts({ severity: 'high' })).toEqual([
      expect.objectContaining({
        id: 'alert-003',
        severity: 'high',
      }),
    ]);
  });
});
