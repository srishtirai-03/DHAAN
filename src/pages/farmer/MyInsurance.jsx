import { Shield, FileText, CheckCircle2, Clock, Circle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getFarmerIdForUser, farmerInsurance } from '../../data/farmerMockData';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

export default function MyInsurance() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const farmerId = getFarmerIdForUser(user?.username);
  const ins = farmerInsurance[farmerId];

  if (!ins) {
    return (
      <div className="farmer-page-empty">
        <Shield size={64} strokeWidth={1.2} />
        <h2>No Insurance Found</h2>
        <p>You don't have an active insurance policy yet.</p>
      </div>
    );
  }

  return (
    <div className="farmer-insurance">
      {/* ── Policy Overview ── */}
      <Card padding="lg" className="farmer-insurance__overview">
        <h2 className="farmer-card-title">
          <Shield size={22} /> {t.insurance.policyOverview}
        </h2>
        <div className="farmer-insurance__details-grid">
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.insurance.policyId}</span>
            <span className="farmer-detail-value">{ins.policyId}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.insurance.scheme}</span>
            <span className="farmer-detail-value">{ins.scheme}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.insurance.crop}</span>
            <span className="farmer-detail-value">{ins.insuredCrop}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.insurance.area}</span>
            <span className="farmer-detail-value">{ins.insuredArea} {t.insurance.acres}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.insurance.coverage}</span>
            <span className="farmer-detail-value farmer-detail-value--highlight">{ins.coverageAmount}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.insurance.premium}</span>
            <span className="farmer-detail-value">{ins.premiumPaid}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.insurance.season}</span>
            <span className="farmer-detail-value">{ins.season}</span>
          </div>
          <div className="farmer-detail-row">
            <span className="farmer-detail-label">{t.insurance.status}</span>
            <Badge
              variant={ins.status === 'Active' ? 'success' : ins.status === 'Under Review' ? 'warning' : 'info'}
              size="sm"
            >
              {ins.status}
            </Badge>
          </div>
        </div>
      </Card>

      {/* ── Progress Tracker ── */}
      <Card padding="lg" className="farmer-insurance__progress">
        <h2 className="farmer-card-title">{t.insurance.progress}</h2>
        <div className="farmer-progress-tracker">
          {ins.stages.map((stage, i) => {
            const isCurrent = i === ins.currentStage;
            const isDone = stage.done;
            return (
              <div
                key={i}
                className={`farmer-progress-step ${isDone ? 'farmer-progress-step--done' : ''} ${isCurrent ? 'farmer-progress-step--current' : ''}`}
              >
                <div className="farmer-progress-step__icon">
                  {isDone ? (
                    <CheckCircle2 size={28} />
                  ) : isCurrent ? (
                    <Clock size={28} />
                  ) : (
                    <Circle size={28} />
                  )}
                </div>
                <div className="farmer-progress-step__info">
                  <span className="farmer-progress-step__label">{stage.label}</span>
                  {stage.date && (
                    <span className="farmer-progress-step__date">{stage.date}</span>
                  )}
                </div>
                {i < ins.stages.length - 1 && (
                  <div className={`farmer-progress-step__line ${isDone ? 'farmer-progress-step__line--done' : ''}`} />
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* ── Documents ── */}
      <Card padding="lg" className="farmer-insurance__documents">
        <h2 className="farmer-card-title">
          <FileText size={20} /> {t.insurance.documents}
        </h2>
        <div className="farmer-table-wrapper">
          <table className="farmer-table">
            <thead>
              <tr>
                <th>{t.insurance.documentName}</th>
                <th>{t.insurance.uploadDate}</th>
                <th>{t.insurance.docStatus}</th>
              </tr>
            </thead>
            <tbody>
              {ins.documents.map((doc, i) => (
                <tr key={i}>
                  <td>{doc.name}</td>
                  <td>{doc.uploadDate}</td>
                  <td>
                    <Badge
                      variant={doc.status === 'Verified' ? 'success' : 'warning'}
                      size="sm"
                    >
                      {doc.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ── Claim History ── */}
      <Card padding="lg" className="farmer-insurance__claims">
        <h2 className="farmer-card-title">{t.insurance.claimHistory}</h2>
        {ins.claims.length === 0 ? (
          <p className="farmer-empty-text">{t.insurance.noClaims}</p>
        ) : (
          <div className="farmer-table-wrapper">
            <table className="farmer-table">
              <thead>
                <tr>
                  <th>{t.insurance.claimId}</th>
                  <th>{t.insurance.claimDate}</th>
                  <th>{t.insurance.claimAmount}</th>
                  <th>{t.insurance.claimStatus}</th>
                </tr>
              </thead>
              <tbody>
                {ins.claims.map((claim, i) => (
                  <tr key={i}>
                    <td>{claim.claimId}</td>
                    <td>{claim.date}</td>
                    <td className="farmer-detail-value--highlight">{claim.amount}</td>
                    <td>
                      <Badge variant="success" size="sm">{claim.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
