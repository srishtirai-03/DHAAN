import { IndianRupee, Wallet, Receipt, TrendingDown, BarChart3 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { budgetData } from '../../data/govMockData';
import Card from '../../components/ui/Card';

export default function BudgetTracking() {
  const { t } = useLanguage();

  const topCards = [
    { label: t.gov.totalAllocation, value: budgetData.totalAllocation, icon: Wallet, color: 'var(--color-brand)' },
    { label: t.gov.disbursed, value: budgetData.disbursed, icon: IndianRupee, color: 'var(--color-success)' },
    { label: t.gov.premiumCollected, value: budgetData.premiumCollected, icon: Receipt, color: 'var(--color-accent-blue)' },
    { label: t.gov.claimsPaid, value: budgetData.claimsPaid, icon: TrendingDown, color: 'var(--color-accent-terracotta)' },
  ];

  return (
    <div className="gov-dashboard">
      <div className="gov-page-header">
        <h1>{t.gov.budgetTracking}</h1>
        <p>PMFBY budget allocation, disbursement &amp; claims analysis</p>
      </div>

      {/* Top KPIs */}
      <div className="gov-stats-row">
        {topCards.map((s, i) => (
          <Card key={i} className="gov-stat-card">
            <div className="gov-stat-card__icon" style={{ background: `${s.color}12`, color: s.color }}>
              <s.icon size={24} />
            </div>
            <div className="gov-stat-card__info">
              <span className="gov-stat-card__value">{s.value}</span>
              <span className="gov-stat-card__label">{s.label}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Disbursement Progress */}
      <Card>
        <h3 className="farmer-card-title">
          <IndianRupee size={20} />
          Overall Disbursement Progress
        </h3>
        <div className="gov-disbursement-area">
          <div className="gov-disbursement-bar">
            <div className="farmer-progress-bar" style={{ height: 20 }}>
              <div
                className="farmer-progress-bar__fill"
                style={{ width: `${budgetData.disbursedPercent}%`, height: '100%' }}
              />
            </div>
            <div className="gov-disbursement-labels">
              <span>₹0</span>
              <span style={{ fontWeight: 700, color: 'var(--color-brand)' }}>
                {budgetData.disbursedPercent}% Disbursed
              </span>
              <span>{budgetData.totalAllocation}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* State-wise Allocation */}
      <Card>
        <h3 className="farmer-card-title">
          <BarChart3 size={20} />
          {t.gov.stateWise}
        </h3>
        <div className="gov-state-allocation">
          {budgetData.stateAllocations.map((s, i) => (
            <div className="gov-state-row" key={i}>
              <span className="gov-state-row__name">{s.state}</span>
              <div className="gov-state-row__bar-area">
                <div className="gov-state-row__bar">
                  <div
                    className="gov-state-row__fill gov-state-row__fill--allocated"
                    style={{ width: `${(s.allocated / 3200) * 100}%` }}
                  />
                  <div
                    className="gov-state-row__fill gov-state-row__fill--disbursed"
                    style={{ width: `${(s.disbursed / 3200) * 100}%` }}
                  />
                </div>
              </div>
              <div className="gov-state-row__values">
                <span>₹{s.allocated} Cr</span>
                <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                  {s.percent}%
                </span>
              </div>
            </div>
          ))}
          <div className="gov-state-legend">
            <span><span className="gov-legend-dot gov-legend-dot--allocated" /> Allocated</span>
            <span><span className="gov-legend-dot gov-legend-dot--disbursed" /> Disbursed</span>
          </div>
        </div>
      </Card>

      {/* Year-over-Year */}
      <Card>
        <h3 className="farmer-card-title">
          <TrendingDown size={20} />
          {t.gov.yoyComparison}
        </h3>
        <div className="farmer-table-wrapper">
          <table className="farmer-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>Allocated (₹ Cr)</th>
                <th>Disbursed (₹ Cr)</th>
                <th>Claims Paid (₹ Cr)</th>
                <th>Utilization</th>
              </tr>
            </thead>
            <tbody>
              {budgetData.yearComparison.map((yr, i) => {
                const util = Math.round((yr.disbursed / yr.allocated) * 100);
                return (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{yr.year}</td>
                    <td>₹{yr.allocated.toLocaleString()}</td>
                    <td>₹{yr.disbursed.toLocaleString()}</td>
                    <td>₹{yr.claims.toLocaleString()}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className="farmer-progress-bar" style={{ width: 80 }}>
                          <div
                            className="farmer-progress-bar__fill"
                            style={{ width: `${util}%` }}
                          />
                        </div>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{util}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
