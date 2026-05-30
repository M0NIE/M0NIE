export default function SovereignPortfolio() {
  const milestones = [
    { label: 'LOI Submitted', status: 'completed' },
    { label: 'Due Diligence Lock', status: 'completed' },
    { label: 'Capital Call Active', status: 'active' },
    { label: 'Escrow Funded', status: 'pending' },
    { label: 'Title Hand-off', status: 'pending' },
  ] as const;

  return (
    <>
      {/* Header */}
      <div className="main-header">
        <h2>Sovereign Portfolio</h2>
        <div className="subtitle">Global real estate capital analytics — consolidated view</div>
      </div>

      {/* KPI Panels */}
      <div className="kpi-grid">
        <div className="kpi-panel">
          <div className="kpi-label">Assets Under Management (AUM)</div>
          <div className="kpi-value gold">$42.8M Secured</div>
        </div>
        <div className="kpi-panel">
          <div className="kpi-label">Blended Portfolio Target IRR</div>
          <div className="kpi-value success">16.4% Net</div>
        </div>
        <div className="kpi-panel">
          <div className="kpi-label">Escrow Capital Liquid Pool</div>
          <div className="kpi-value gold">$4,250,000</div>
        </div>
      </div>

      {/* Capital Lifecycle Milestones */}
      <div>
        <div className="section-title">Capital Lifecycle Milestones</div>
        <div className="lifecycle-track">
          {milestones.map((m, i) => (
            <div key={m.label} style={{ display: 'contents' }}>
              {i > 0 && (
                <div
                  className={`lifecycle-connector ${milestones[i - 1].status !== 'pending' ? 'filled' : ''}`}
                />
              )}
              <div className="lifecycle-node">
                <div
                  className={`lifecycle-dot ${
                    m.status === 'completed' ? 'completed' : m.status === 'active' ? 'active' : ''
                  }`}
                />
                <div
                  className={`lifecycle-label ${
                    m.status === 'completed' || m.status === 'active' ? 'active' : ''
                  }`}
                >
                  {m.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}