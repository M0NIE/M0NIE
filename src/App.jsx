import { useState } from 'react';
import OperationsOverview from './OperationsOverview';
import SmartSchedulingMatrix from './SmartSchedulingMatrix';
import FollowUpLedger from './FollowUpLedger';
import './App.css';

const NAV_ITEMS = [
  { key: 'overview', label: 'Operations Overview', icon: '📊' },
  { key: 'scheduling', label: 'Smart Scheduling Matrix', icon: '📅' },
  { key: 'ledger', label: 'Follow-up Ledger', icon: '📋' },
];

function App() {
  const [activeView, setActiveView] = useState('overview');

  const renderView = () => {
    switch (activeView) {
      case 'overview':
        return <OperationsOverview />;
      case 'scheduling':
        return <SmartSchedulingMatrix />;
      case 'ledger':
        return <FollowUpLedger />;
      default:
        return <OperationsOverview />;
    }
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="sidebar-logo">RF</span>
          <h1 className="sidebar-title">RemindFlow</h1>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              className={`nav-btn ${activeView === item.key ? 'active' : ''}`}
              onClick={() => setActiveView(item.key)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className="sidebar-version">v1.0.0</span>
        </div>
      </aside>

      <main className="main-content">
        <div className="view-container animate-in" key={activeView}>
          {renderView()}
        </div>
      </main>
    </div>
  );
}

export default App;