import { useState, useCallback } from 'react';

const ASSET_CLASSES = [
  'Multi-Family Tier 1',
  'High-Rise Commercial',
  'Luxury Residential Development',
  'Industrial Logistics Hub',
] as const;

type AssetClass = (typeof ASSET_CLASSES)[number];

interface UnderwritingMetrics {
  projectedDistrib: string;
  leverageRatio: string;
  acqFeeMargin: string;
  totalRaise: string;
  assetClass: string;
}

function computeProForma(
  assetClass: AssetClass,
  raiseRequired: number
): UnderwritingMetrics {
  const multipliers: Record<AssetClass, { distrib: number; leverage: number; fee: number }> = {
    'Multi-Family Tier 1': { distrib: 0.072, leverage: 0.65, fee: 0.025 },
    'High-Rise Commercial': { distrib: 0.085, leverage: 0.70, fee: 0.030 },
    'Luxury Residential Development': { distrib: 0.095, leverage: 0.60, fee: 0.035 },
    'Industrial Logistics Hub': { distrib: 0.078, leverage: 0.68, fee: 0.028 },
  };

  const m = multipliers[assetClass] ?? multipliers['Multi-Family Tier 1'];
  const annualDistrib = raiseRequired * m.distrib;
  const leveredEquity = raiseRequired * (1 - m.leverage);
  const feeAmount = raiseRequired * m.fee;

  return {
    projectedDistrib: `$${(annualDistrib / 1000000).toFixed(2)}M / yr`,
    leverageRatio: `${(m.leverage * 100).toFixed(0)}% LTV`,
    acqFeeMargin: `${(m.fee * 100).toFixed(1)}% ($${(feeAmount / 1000).toFixed(0)}K)`,
    totalRaise: `$${(raiseRequired / 1000000).toFixed(2)}M`,
    assetClass,
  };
}

interface Props {
  showToast: (msg: string) => void;
}

export default function DealUnderwriting({ showToast }: Props) {
  const [title, setTitle] = useState('');
  const [assetClass, setAssetClass] = useState<AssetClass>('Multi-Family Tier 1');
  const [raiseRequired, setRaiseRequired] = useState<number>(5000000);
  const [dueDiligence, setDueDiligence] = useState(
    'Class-A asset, Opportunity Zone taxonomy verified, 1031-exchange eligible'
  );

  const [proForma, setProForma] = useState<UnderwritingMetrics>(
    computeProForma('Multi-Family Tier 1', 5000000)
  );
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const updateProForma = useCallback(
    (cls: AssetClass, raise: number) => {
      setProForma(computeProForma(cls, raise));
    },
    []
  );

  const handleClassChange = (val: string) => {
    const cls = val as AssetClass;
    setAssetClass(cls);
    updateProForma(cls, raiseRequired);
  };

  const handleRaiseChange = (val: string) => {
    const num = Number(val) || 0;
    setRaiseRequired(num);
    updateProForma(assetClass, num);
  };

  const handleIncorporate = () => {
    if (!title.trim()) return;
    setLoading(true);
    setShowSuccess(false);

    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
      showToast('Asset prospectus encrypted and filed to fund architecture.');
    }, 1000);
  };

  return (
    <>
      <div className="main-header">
        <h2>Deal Underwriting Terminal</h2>
        <div className="subtitle">
          Institutional asset allocation &amp; underwriting workspace
        </div>
      </div>

      <div className="underwriting-layout">
        {/* Left Panel — Asset Intake Form */}
        <div className="underwriting-panel" style={{ position: 'relative' }}>
          <div className="panel-title">Asset Intake Form</div>

          {loading && <div className="shimmer-overlay" />}

          <div className="form-group">
            <label className="form-label">Property Asset Title</label>
            <input
              className="form-input"
              placeholder="e.g. 245 Park Avenue Portfolio"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Asset Classification</label>
            <select className="form-select" value={assetClass} onChange={(e) => handleClassChange(e.target.value)}>
              {ASSET_CLASSES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Total Capital Raise Required ($)</label>
            <input
              className="form-input"
              type="number"
              value={raiseRequired}
              onChange={(e) => handleRaiseChange(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Due Diligence &amp; Zoning Parameters</label>
            <textarea
              className="form-textarea"
              value={dueDiligence}
              onChange={(e) => setDueDiligence(e.target.value)}
            />
          </div>

          <button
            className="btn-gold"
            disabled={loading || !title.trim()}
            onClick={handleIncorporate}
          >
            {loading
              ? 'Encrypting…'
              : 'Incorporate Asset into Fund'}
          </button>

          {showSuccess && (
            <div className="success-badge" style={{ marginTop: 8 }}>
              ✓ Asset prospectus encrypted and filed to fund architecture.
            </div>
          )}
        </div>

        {/* Right Panel — Underwriting Projection */}
        <div className="underwriting-panel">
          <div className="panel-title">Underwriting Projection</div>

          <div className="pro-forma-card">
            <div className="pro-forma-row">
              <span className="pro-forma-label">Asset Classification</span>
              <span className="pro-forma-value">{proForma.assetClass}</span>
            </div>
            <div className="pro-forma-row">
              <span className="pro-forma-label">Total Capital Raise</span>
              <span className="pro-forma-value gold">{proForma.totalRaise}</span>
            </div>
            <div className="pro-forma-row">
              <span className="pro-forma-label">Projected Annual Distributions</span>
              <span className="pro-forma-value">{proForma.projectedDistrib}</span>
            </div>
            <div className="pro-forma-row">
              <span className="pro-forma-label">Asset Leverage Ratio</span>
              <span className="pro-forma-value">{proForma.leverageRatio}</span>
            </div>
            <div className="pro-forma-row">
              <span className="pro-forma-label">Acquisition Fee Margin</span>
              <span className="pro-forma-value">{proForma.acqFeeMargin}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}