import { TrendingUp, Building2, Clock, XCircle, BarChart3 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { policyMetrics } from '../../data/govMockData';
import Card from '../../components/ui/Card';

export default function PolicyOversight() {
  const { t } = useLanguage();

  return (
    <div className="gov-dashboard">
      <div className="gov-page-header">
        <h1>{t.gov.policyOversight}</h1>
        <p>PMFBY policy monitoring &amp; insurer performance</p>
      </div>

      {/* KPI Row */}
      <div className="gov-stats-row">
        <Card className="gov-stat-card">
          <div className="gov-stat-card__icon" style={{ background: 'rgba(39,78,42,0.1)', color: 'var(--color-brand)' }}>
            <TrendingUp size={24} />
          </div>
          <div className="gov-stat-card__info">
            <span className="gov-stat-card__value">{policyMetrics.penetrationRate}</span>
            <span className="gov-stat-card__label">{t.gov.penetrationRate}</span>
          </div>
        </Card>
        <Card className="gov-stat-card">
          <div className="gov-stat-card__icon" style={{ background: 'rgba(107,142,173,0.1)', color: 'var(--color-accent-blue)' }}>
            <Clock size={24} />
          </div>
          <div className="gov-stat-card__info">
            <span className="gov-stat-card__value">{policyMetrics.avgSettlementDays} {t.gov.days}</span>
            <span className="gov-stat-card__label">{t.gov.settlementTime}</span>
          </div>
        </Card>
        <Card className="gov-stat-card">
          <div className="gov-stat-card__icon" style={{ background: 'rgba(198,40,40,0.1)', color: 'var(--color-error)' }}>
            <XCircle size={24} />
          </div>
          <div className="gov-stat-card__info">
            <span className="gov-stat-card__value">{policyMetrics.rejectionRate}</span>
            <span className="gov-stat-card__label">{t.gov.rejectionRate}</span>
          </div>
        </Card>
      </div>

      {/* Enrollment Trend */}
      <Card>
        <h3 className="farmer-card-title">
          <BarChart3 size={20} />
          {t.gov.enrollmentTrend}
        </h3>
        <div className="gov-bar-chart">
          {policyMetrics.enrollmentTrend.map((item, i) => {
            const maxVal = Math.max(...policyMetrics.enrollmentTrend.map(x => x.count));
            const pct = (item.count / maxVal) * 100;
            return (
              <div className="gov-bar-chart__item" key={i}>
                <span className="gov-bar-chart__label">{item.year}</span>
                <div className="gov-bar-chart__track">
                  <div
                    className="gov-bar-chart__fill"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="gov-bar-chart__value">{(item.count / 1000).toFixed(0)}K</span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Insurer Performance Table */}
      <Card>
        <h3 className="farmer-card-title">
          <Building2 size={20} />
          Insurance Company Performance
        </h3>
        <div className="farmer-table-wrapper">
          <table className="farmer-table">
            <thead>
              <tr>
                <th>Insurance Company</th>
                <th>Active Policies</th>
                <th>{t.gov.settlementTime}</th>
                <th>{t.gov.rejectionRate}</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              {policyMetrics.insurerPerformance.map((ins, i) => {
                const rating = ins.settlementDays <= 30 ? 'Excellent' :
                  ins.settlementDays <= 35 ? 'Good' : ins.settlementDays <= 40 ? 'Fair' : 'Poor';
                return (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{ins.name}</td>
                    <td>{ins.policies.toLocaleString()}</td>
                    <td>{ins.settlementDays} {t.gov.days}</td>
                    <td>{ins.rejectionRate}%</td>
                    <td>
                      <span className={`gov-rating gov-rating--${rating.toLowerCase()}`}>
                        {rating}
                      </span>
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
