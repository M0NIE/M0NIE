export default function OperationsOverview() {
  const kpis = [
    { label: 'Total Reminders Dispatched', value: '1,420', unit: 'Logs', icon: '📤' },
    { label: 'Missed Appointments Intercepted', value: '94.2', unit: '%', icon: '🛡️' },
    { label: 'Estimated Weekly Revenue Saved', value: '$4,850', unit: '', icon: '💰' },
  ];

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const timeSlots = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

  const appointments = {
    'Mon-8': { name: 'Sarah Chen', type: 'Consultation' },
    'Mon-10': { name: 'Marcus Webb', type: 'Corporate Sync' },
    'Mon-14': { name: 'Elena Voss', type: 'Quarterly Review' },
    'Tue-9': { name: 'James Carter', type: 'Executive Consult' },
    'Tue-11': { name: 'Priya Sharma', type: 'Onboarding' },
    'Tue-15': { name: 'David Kim', type: 'Follow-up' },
    'Wed-8': { name: 'Lisa Park', type: 'Corporate Sync' },
    'Wed-13': { name: 'Tom Anderson', type: 'Consultation' },
    'Wed-16': { name: 'Nina Patel', type: 'Review' },
    'Thu-10': { name: 'Ryan Brooks', type: 'Executive Consult' },
    'Thu-14': { name: 'Mia Torres', type: 'Onboarding' },
    'Thu-17': { name: 'Omar Hassan', type: 'Quarterly Review' },
    'Fri-9': { name: 'Anna Kowalski', type: 'Consultation' },
    'Fri-11': { name: 'Carlos Mendez', type: 'Corporate Sync' },
    'Fri-15': { name: 'Yuki Tanaka', type: 'Follow-up' },
  };

  return (
    <div className="overview">
      <h2 className="view-title">Operations Overview</h2>

      <div className="kpi-grid">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="kpi-card">
            <span className="kpi-icon">{kpi.icon}</span>
            <div className="kpi-body">
              <span className="kpi-value">
                {kpi.value}
                {kpi.unit && <span className="kpi-unit">{kpi.unit}</span>}
              </span>
              <span className="kpi-label">{kpi.label}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="roster-section">
        <h3 className="section-title">Weekly Occupancy Roster</h3>
        <div className="roster-grid">
          <div className="roster-header">
            <div className="roster-corner"></div>
            {weekDays.map((day) => (
              <div key={day} className="roster-day-header">{day}</div>
            ))}
          </div>
          {timeSlots.map((time) => (
            <div key={time} className="roster-row">
              <div className="roster-time">{time}</div>
              {weekDays.map((day) => {
                const key = `${day}-${time.split(':')[0]}`;
                const apt = appointments[key];
                return (
                  <div key={day} className={`roster-cell ${apt ? 'occupied' : ''}`}>
                    {apt && (
                      <div className="roster-apt">
                        <span className="roster-apt-name">{apt.name}</span>
                        <span className="roster-apt-type">{apt.type}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}