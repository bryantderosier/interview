import type { BankingAlert } from '../types';

interface AlertListProps {
  alerts: BankingAlert[];
  onMarkRead: (alertId: string) => void;
}

export function AlertList({ alerts, onMarkRead }: AlertListProps) {
  return (
    <section aria-labelledby="alerts-heading" className="card">
      <h2 id="alerts-heading">Alerts</h2>

      <div className="button-row" aria-label="Alert filters">
        <button type="button">All</button>
        <button type="button">Unread</button>
      </div>

      <ul className="stack">
        {alerts.map((alert) => (
          <li key={alert.id} className="stack">
            <strong>{alert.title}</strong>
            <span>{alert.message}</span>
            <button type="button" onClick={() => onMarkRead(alert.id)}>
              Mark read
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
