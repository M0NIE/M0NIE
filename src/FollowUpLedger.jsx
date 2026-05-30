import { useState } from 'react';

const initialRows = [
  { id: 'ID-8492', service: 'Corporate Account Sync', method: 'SMS Text Alert', badge: 'Confirmed via SMS', badgeClass: 'badge-confirmed', archived: false },
  { id: 'ID-3102', service: 'Executive Consultation', method: 'Email Dispatch', badge: 'Pending Response', badgeClass: 'badge-pending', archived: false },
  { id: 'ID-7715', service: 'Quarterly Review', method: 'Voice Automation', badge: 'Alert Dispatched', badgeClass: 'badge-dispatched', archived: false },
  { id: 'ID-5503', service: 'Client Onboarding', method: 'Email Dispatch', badge: 'Confirmed via SMS', badgeClass: 'badge-confirmed', archived: false },
];

export default function FollowUpLedger() {
  const [rows, setRows] = useState(initialRows);
  const [toast, setToast] = useState(null);

  const triggerPing = (rowId) => {
    setToast(`Deploying on-demand priority alert to user mobile device... (${rowId})`);
    setTimeout(() => setToast(null), 3000);
  };

  const archiveRow = (rowId) => {
    setRows((prev) => prev.filter((r) => r.id !== rowId));
  };

  return (
    <div className="ledger">
      <h2 className="view-title">Follow-up Ledger</h2>

      {toast && <div className="toast">{toast}</div>}

      <div className="table-wrapper">
        <table className="ledger-table">
          <thead>
            <tr>
              <th>Customer Reference ID</th>
              <th>Scheduled Service</th>
              <th>Contact Method</th>
              <th>Automation Status Badge</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="ledger-row">
                <td className="cell-id">{row.id}</td>
                <td>{row.service}</td>
                <td>{row.method}</td>
                <td>
                  <span className={`badge ${row.badgeClass}`}>{row.badge}</span>
                </td>
                <td className="cell-actions">
                  <button
                    className="btn-ping"
                    onClick={() => triggerPing(row.id)}
                  >
                    Trigger Manual Ping
                  </button>
                  <button
                    className="btn-archive"
                    onClick={() => archiveRow(row.id)}
                  >
                    Archive Log
                  </button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="empty-state">
                  All logs archived. No records remain.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}