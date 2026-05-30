import { useState } from 'react';

export default function SmartSchedulingMatrix() {
  const [form, setForm] = useState({
    name: '',
    contactMethod: 'SMS Text Alert',
    dateTime: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (success) setSuccess(false);
  };

  const previewMessage = () => {
    const name = form.name || '[Client Name]';
    const date = form.dateTime || '[Date/Time]';
    let intro = 'RemindFlow Automated Notification';
    let body = `Hello ${name}, this is a friendly reminder of your upcoming appointment scheduled for ${date}.`;
    if (form.notes) {
      body += ` ${form.notes}`;
    }
    return `${intro}\n━━━━━━━━━━━━━━━━━━\n${body}\n━━━━━━━━━━━━━━━━━━\nReply STOP to opt out.`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
    }, 1000);
  };

  return (
    <div className="scheduling">
      <h2 className="view-title">Smart Scheduling Matrix</h2>

      <div className="matrix-panels">
        <div className="form-panel">
          <h3 className="section-title">Appointment Configuration</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Client Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="e.g. John Doe"
              />
            </div>

            <div className="form-group">
              <label>Primary Contact Method</label>
              <select
                value={form.contactMethod}
                onChange={(e) => updateField('contactMethod', e.target.value)}
              >
                <option>SMS Text Alert</option>
                <option>Email Dispatch</option>
                <option>Voice Automation</option>
              </select>
            </div>

            <div className="form-group">
              <label>Appointment Date/Time</label>
              <input
                type="text"
                value={form.dateTime}
                onChange={(e) => updateField('dateTime', e.target.value)}
                placeholder="e.g. June 15, 2025 at 10:00 AM"
              />
            </div>

            <div className="form-group">
              <label>Custom Automation Notification Notes</label>
              <textarea
                value={form.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                placeholder="Arrive 15 minutes early, bring ID documentation"
                rows={4}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Processing...' : 'Initialize Automation Protocol'}
            </button>

            {submitting && (
              <div className="skeleton-loader">
                <div className="skeleton-bar" />
                <div className="skeleton-bar" />
                <div className="skeleton-bar skeleton-bar--short" />
              </div>
            )}

            {success && (
              <div className="success-badge">
                ✓ Sequence successfully locked into live dispatch queue.
              </div>
            )}
          </form>
        </div>

        <div className="preview-panel">
          <h3 className="section-title">Live SMS Preview</h3>
          <div className="phone-mockup">
            <div className="phone-notch"></div>
            <div className="phone-screen">
              <div className="phone-header">
                <span className="phone-time">12:00</span>
                <span className="phone-battery">🔋</span>
              </div>
              <div className="sms-bubble sms-sent">
                <div className="sms-label">RemindFlow</div>
                <div className="sms-text">{previewMessage()}</div>
                <div className="sms-time">Now</div>
              </div>
            </div>
            <div className="phone-home"></div>
          </div>
        </div>
      </div>
    </div>
  );
}