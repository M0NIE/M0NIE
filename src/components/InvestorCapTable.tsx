import { useState, useCallback } from 'react';

interface Investor {
  id: string;
  tokenId: string;
  entity: string;
  committedCapital: string;
  badge: 'Capital Cleared' | 'Escrow Pending' | 'Documentation Review';
}

const INITIAL_INVESTORS: Investor[] = [
  {
    id: '1',
    tokenId: 'LP-9042',
    entity: 'Apex Capital Trust',
    committedCapital: '$1,500,000',
    badge: 'Capital Cleared',
  },
  {
    id: '2',
    tokenId: 'LP-1108',
    entity: 'Sovereign Wealth Node',
    committedCapital: '$2,000,000',
    badge: 'Escrow Pending',
  },
  {
    id: '3',
    tokenId: 'LP-2237',
    entity: 'Meridian Family Office',
    committedCapital: '$3,250,000',
    badge: 'Documentation Review',
  },
  {
    id: '4',
    tokenId: 'LP-4591',
    entity: 'Alpine Capital Partners',
    committedCapital: '$875,000',
    badge: 'Capital Cleared',
  },
];

function badgeClass(badge: Investor['badge']) {
  switch (badge) {
    case 'Capital Cleared':
      return 'badge-success';
    case 'Escrow Pending':
      return 'badge-warning';
    case 'Documentation Review':
      return 'badge-info';
  }
}

interface Props {
  showToast: (msg: string) => void;
}

export default function InvestorCapTable({ showToast }: Props) {
  const [investors, setInvestors] = useState<Investor[]>(INITIAL_INVESTORS);
  const [removingIds, setRemovingIds] = useState<Set<string>>(new Set());

  const handleGenerateWire = useCallback(
    (investor: Investor) => {
      const token = `VLDX-${investor.tokenId}-${Date.now().toString(36).toUpperCase()}-WIRE`;
      navigator.clipboard.writeText(token).then(
        () => {
          showToast('Secure electronic transfer framework initialized.');
        },
        () => {
          // Fallback: just show toast
          showToast('Secure electronic transfer framework initialized.');
        }
      );
    },
    [showToast]
  );

  const handleLiquidate = useCallback(
    (id: string) => {
      setRemovingIds((prev) => new Set(prev).add(id));
      setTimeout(() => {
        setInvestors((prev) => prev.filter((inv) => inv.id !== id));
        setRemovingIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
        showToast('Position liquidated.');
      }, 350);
    },
    [showToast]
  );

  return (
    <>
      <div className="main-header">
        <h2>Investor Cap Table</h2>
        <div className="subtitle">
          Active LP capital placement registry &mdash; {investors.length} positions
        </div>
      </div>

      <div className="cap-table-container">
        <table className="cap-table">
          <thead>
            <tr>
              <th>Member Token ID</th>
              <th>Entity Classification</th>
              <th>Committed Capital</th>
              <th>Verification State</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {investors.map((inv) => (
              <tr
                key={inv.id}
                className={removingIds.has(inv.id) ? 'removing' : ''}
              >
                <td>
                  <span className="mono-value">{inv.tokenId}</span>
                </td>
                <td>{inv.entity}</td>
                <td>
                  <span className="mono-value">{inv.committedCapital}</span>
                </td>
                <td>
                  <span className={`badge ${badgeClass(inv.badge)}`}>
                    {inv.badge}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    <button
                      className="btn-sm btn-info"
                      onClick={() => handleGenerateWire(inv)}
                    >
                      Generate Tax Wire Form
                    </button>
                    <button
                      className="btn-sm btn-danger"
                      onClick={() => handleLiquidate(inv.id)}
                    >
                      Liquidate Position
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {investors.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  No active positions. All positions liquidated.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}