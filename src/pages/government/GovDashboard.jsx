import {
  Users, Shield, FileCheck, IndianRupee, AlertTriangle,
  TrendingUp, MapPin, Eye, ChevronRight
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { govStats, districtData, fraudAlerts } from '../../data/govMockData';
import Card from '../../components/ui/Card';
import StatusBadge from '../../components/common/StatusBadge';

export default function GovDashboard() {
  const { t } = useLanguage();

  const statCards = [
    { label: t.gov.totalFarmers, value: govStats.totalFarmers, icon: Users, color: 'var(--color-brand)' },
    { label: t.gov.activePolicies, value: govStats.activePolicies, icon: Shield, color: 'var(--color-accent-blue)' },
    { label: t.gov.claimsProcessed, value: govStats.claimsProcessed, icon: FileCheck, color: 'var(--color-accent-terracotta)' },
    { label: t.gov.subsidyDisbursed, value: govStats.subsidyDisbursed, icon: IndianRupee, color: 'var(--color-success)' },
  ];

  return (
    <div className="gov-dashboard">
      {/* Page Title */}
      <div className="gov-page-header">
        <h1>{t.gov.stateOverview}</h1>
        <p>{t.gov.title}</p>
      </div>

      {/* Stats Row */}
      <div className="gov-stats-row">
        {statCards.map((s, i) => (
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

      {/* Two-column: Compliance + Fraud Alerts */}
      <div className="gov-dashboard__row">
        {/* Compliance Meter */}
        <Card>
          <h3 className="farmer-card-title">
            <TrendingUp size={20} />
            {t.gov.complianceMeter}
          </h3>
          <div className="gov-compliance-ring">
            <svg className="gov-compliance-svg" viewBox="0 0 120 120">
              <circle className="gov-compliance-bg" cx="60" cy="60" r="50" />
              <circle
                className="gov-compliance-fill"
                cx="60" cy="60" r="50"
                stroke="var(--color-brand)"
                strokeDasharray={`${govStats.complianceRate * 3.14} ${314 - govStats.complianceRate * 3.14}`}
              />
            </svg>
            <div className="gov-compliance-text">
              <span className="gov-compliance-value">{govStats.complianceRate}%</span>
              <span className="gov-compliance-label">Compliant</span>
            </div>
          </div>
        </Card>

        {/* Fraud Alerts */}
        <Card>
          <h3 className="farmer-card-title">
            <AlertTriangle size={20} style={{ color: 'var(--color-error)' }} />
            {t.gov.fraudAlerts}
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: 16 }}>
            {t.gov.fraudDesc}
          </p>
          <div className="gov-fraud-list">
            {fraudAlerts.slice(0, 3).map(alert => (
              <div className="gov-fraud-item" key={alert.id}>
                <div className="gov-fraud-item__header">
                  <span className="gov-fraud-item__type">{alert.type}</span>
                  <StatusBadge status={alert.severity === 'High' ? 'Flagged' : 'Warning'} />
                </div>
                <p className="gov-fraud-item__desc">{alert.description}</p>
                <div className="gov-fraud-item__meta">
                  <span><MapPin size={14} /> {alert.district}</span>
                  <span>{alert.farmersAffected} farmers affected</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* District Performance Table */}
      <Card>
        <h3 className="farmer-card-title">
          <Eye size={20} />
          {t.gov.districtPerformance}
        </h3>
        <div className="farmer-table-wrapper">
          <table className="farmer-table">
            <thead>
              <tr>
                <th>District</th>
                <th>State</th>
                <th>Enrolled</th>
                <th>Policies</th>
                <th>Compliance</th>
                <th>Claims Settled</th>
                <th>Pending</th>
              </tr>
            </thead>
            <tbody>
              {districtData.map(d => (
                <tr key={d.district}>
                  <td style={{ fontWeight: 600 }}>{d.district}</td>
                  <td>{d.state}</td>
                  <td>{d.enrolled.toLocaleString()}</td>
                  <td>{d.policies.toLocaleString()}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="farmer-progress-bar" style={{ width: 80 }}>
                        <div
                          className="farmer-progress-bar__fill"
                          style={{
                            width: `${d.compliance}%`,
                            background: d.compliance >= 90 ? 'var(--color-success)' : d.compliance >= 80 ? 'var(--color-brand)' : 'var(--color-warning)',
                          }}
                        />
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{d.compliance}%</span>
                    </div>
                  </td>
                  <td>{d.claimsSettled.toLocaleString()}</td>
                  <td style={{ color: d.pendingClaims > 200 ? 'var(--color-error)' : 'var(--color-text-secondary)' }}>
                    {d.pendingClaims}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
