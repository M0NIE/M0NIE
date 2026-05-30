import { useState, useCallback } from 'react';
import SovereignPortfolio from './components/SovereignPortfolio';
import DealUnderwriting from './components/DealUnderwriting';
import InvestorCapTable from './components/InvestorCapTable';

type View = 'portfolio' | 'underwriting' | 'captable';

const NAV_ITEMS: { id: View; icon: string; label: string }[] = [
  { id: 'portfolio', icon: '◈', label: 'Sovereign Portfolio' },
  { id: 'underwriting', icon: '▣', label: 'Deal Underwriting Terminal' },
  { id: 'captable', icon: '▤', label: 'Investor Cap Table' },
];

export default function App() {
  const [activeView, setActiveView] = useState<View>('portfolio');
  const [toasts, setToasts] = useState<string[]>([]);

  const showToast = useCallback((msg: string) => {
    setToasts((prev) => [...prev, msg]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t !== msg));
    }, 3500);
  }, []);

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h1>VeloSyndicate</h1>
          <div className="sub">Private Capital Terminal</div>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeView === item.id ? 'active' : ''}`}
              onClick={() => setActiveView(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">Swiss Banking Architecture v1.0</div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {activeView === 'portfolio' && <SovereignPortfolio />}
        {activeView === 'underwriting' && (
          <DealUnderwriting showToast={showToast} />
        )}
        {activeView === 'captable' && (
          <InvestorCapTable showToast={showToast} />
        )}
      </main>

      {/* Toasts */}
      <div className="toast-container">
        {toasts.map((t, i) => (
          <div key={i} className="toast">
            {t}
          </div>
        ))}
      </div>
    </div>
  );
}