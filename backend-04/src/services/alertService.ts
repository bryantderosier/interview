import { AlertRepository } from '../repositories/alertRepository.js';
import type { CustomerAlert, ListAlertsQuery } from '../schemas/alert.js';

export class AlertService {
  constructor(private readonly alertRepository: AlertRepository) {}

  listAlerts(query: ListAlertsQuery): CustomerAlert[] {
    const alerts = this.alertRepository.list();

    // TODO: Apply the optional severity filter.
    void query;
    return alerts;
  }
}
