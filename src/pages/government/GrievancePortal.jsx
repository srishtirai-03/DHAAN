import { useState } from 'react';
import {
  MessageSquareWarning, CheckCircle2, Clock, AlertTriangle,
  ArrowUpRight, Search
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { grievanceStats, grievanceList } from '../../data/govMockData';
import Card from '../../components/ui/Card';
import StatusBadge from '../../components/common/StatusBadge';

export default function GrievancePortal() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = grievanceList.filter(g => {
    const matchFilter = filter === 'all' || g.status.toLowerCase() === filter;
    const matchSearch = !search ||
      g.farmer.toLowerCase().includes(search.toLowerCase()) ||
      g.issue.toLowerCase().includes(search.toLowerCase()) ||
      g.district.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const statCards = [
    { label: t.gov.totalGrievances, value: grievanceStats.total, icon: MessageSquareWarning, color: 'var(--color-accent-blue)' },
    { label: t.gov.resolved, value: grievanceStats.resolved, icon: CheckCircle2, color: 'var(--color-success)' },
    { label: t.gov.pending, value: grievanceStats.pending, icon: Clock, color: 'var(--color-warning)' },
    { label: t.gov.escalated, value: grievanceStats.escalated, icon: ArrowUpRight, color: 'var(--color-error)' },
  ];

  return (
    <div className="gov-dashboard">
      <div className="gov-page-header">
        <h1>{t.gov.grievancePortal}</h1>
        <p>{t.gov.avgResolution}: <strong>{grievanceStats.avgResolutionDays} {t.gov.days}</strong></p>
      </div>

      {/* Stats */}
      <div className="gov-stats-row">
        {statCards.map((s, i) => (
          <Card key={i} className="gov-stat-card">
            <div className="gov-stat-card__icon" style={{ background: `${s.color}15`, color: s.color }}>
              <s.icon size={24} />
            </div>
            <div className="gov-stat-card__info">
              <span className="gov-stat-card__value">{s.value.toLocaleString()}</span>
              <span className="gov-stat-card__label">{s.label}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <div className="gov-grievance-toolbar">
          <div className="gov-grievance-filters">
            {['all', 'pending', 'resolved', 'escalated'].map(f => (
              <button
                key={f}
                className={`gov-filter-btn ${filter === f ? 'gov-filter-btn--active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="gov-grievance-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search grievances..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="farmer-table-wrapper">
          <table className="farmer-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>{t.gov.complainant}</th>
                <th>District</th>
                <th>{t.gov.issue}</th>
                <th>Priority</th>
                <th>{t.gov.status}</th>
                <th>{t.gov.date}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(g => (
                <tr key={g.id}>
                  <td style={{ fontWeight: 600, color: 'var(--color-brand)' }}>{g.id}</td>
                  <td style={{ fontWeight: 500 }}>{g.farmer}</td>
                  <td>{g.district}</td>
                  <td style={{ maxWidth: 280, fontSize: '0.85rem' }}>{g.issue}</td>
                  <td>
                    <span className={`gov-priority gov-priority--${g.priority.toLowerCase()}`}>
                      {g.priority}
                    </span>
                  </td>
                  <td><StatusBadge status={g.status} /></td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{g.date}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: 32, color: 'var(--color-text-muted)' }}>
                    No grievances match the filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
