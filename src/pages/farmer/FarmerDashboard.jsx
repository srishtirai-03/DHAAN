import {
  Camera, Shield, Wheat, HelpCircle,
  Cloud, Sun, Sprout, ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';
import {
  getFarmerIdForUser, farmerInsurance, farmerCrops,
  farmerActivity
} from '../../data/farmerMockData';
import { farmers } from '../../data/mockData';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

export default function FarmerDashboard() {
  const { user, role } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const farmerId = getFarmerIdForUser(user?.username);
  const farmer = farmers.find(f => f.farmerId === farmerId);
  const insurance = farmerInsurance[farmerId];
  const crops = farmerCrops[farmerId];
  const activity = farmerActivity[farmerId] || [];

  const quickActions = [
    { icon: Camera, label: t.dashboard.uploadPhoto, color: 'var(--color-brand)', path: '/farmer/timeline' },
    { icon: Shield, label: t.dashboard.checkInsurance, color: 'var(--color-accent-terracotta)', path: '/farmer/insurance' },
    { icon: Wheat, label: t.dashboard.viewCrops, color: 'var(--color-accent-blue)', path: '/farmer/crops' },
    { icon: HelpCircle, label: t.dashboard.getHelp, color: 'var(--color-text-secondary)', path: '/farmer/profile' },
  ];

  const activityTypeIcons = {
    upload: Camera,
    insurance: Shield,
    verification: Sprout,
    crop: Wheat,
  };

  // Insurance progress percentage
  const progressPercent = insurance
    ? Math.round(((insurance.currentStage + 1) / insurance.stages.length) * 100)
    : 0;

  return (
    <div className="farmer-dashboard">
      {/* ── Welcome Card ── */}
      <Card padding="lg" className="farmer-welcome-card">
        <div className="farmer-welcome-card__content">
          <div>
            <h1 className="farmer-welcome-card__greeting">
              {t.dashboard.welcome.replace('{name}', user?.name || 'Farmer')}
            </h1>
            <p className="farmer-welcome-card__sub">{t.dashboard.welcomeSub}</p>
            {farmer && (
              <p className="farmer-welcome-card__meta">
                {farmer.village}, {farmer.district} · {farmer.cropSeason}
              </p>
            )}
          </div>
          <div className="farmer-welcome-card__visual">
            <Sun size={48} className="farmer-welcome-sun" />
            <Cloud size={36} className="farmer-welcome-cloud" />
          </div>
        </div>
      </Card>

      {/* ── Insurance Status + Quick Actions Row ── */}
      <div className="farmer-dashboard__row">
        {/* Insurance Status */}
        <Card padding="lg" className="farmer-insurance-status-card">
          <div className="farmer-insurance-status__header">
            <Shield size={24} />
            <h3>{t.dashboard.insuranceStatus}</h3>
          </div>
          {insurance ? (
            <>
              <div className="farmer-insurance-status__progress">
                <div className="farmer-progress-bar">
                  <div
                    className="farmer-progress-bar__fill"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="farmer-progress-bar__label">{progressPercent}%</span>
              </div>
              <p className="farmer-insurance-status__stage">
                <span>{t.dashboard.currentStage}:</span>
                <Badge variant={insurance.status === 'Active' ? 'success' : 'warning'} size="sm">
                  {insurance.stages[insurance.currentStage]?.label}
                </Badge>
              </p>
              <p className="farmer-insurance-status__policy">
                {insurance.insuredCrop} · {insurance.coverageAmount}
              </p>
              <Button
                variant="secondary"
                size="sm"
                icon={ArrowRight}
                onClick={() => navigate('/farmer/insurance')}
              >
                {t.common.viewAll}
              </Button>
            </>
          ) : (
            <p className="farmer-insurance-status__empty">No active insurance.</p>
          )}
        </Card>

        {/* Quick Actions */}
        <div className="farmer-quick-actions">
          <h3 className="farmer-quick-actions__title">{t.dashboard.quickActions}</h3>
          <div className="farmer-quick-actions__grid">
            {quickActions.map((action, i) => (
              <button
                key={i}
                className="farmer-quick-action-card"
                onClick={() => navigate(action.path)}
              >
                <div
                  className="farmer-quick-action-card__icon"
                  style={{ color: action.color, backgroundColor: `${action.color}12` }}
                >
                  <action.icon size={32} strokeWidth={1.8} />
                </div>
                <span className="farmer-quick-action-card__label">{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom Row: Activity + Advisory ── */}
      <div className="farmer-dashboard__row">
        {/* Recent Activity */}
        <Card padding="lg" className="farmer-activity-card">
          <h3 className="farmer-card-title">{t.dashboard.recentActivity}</h3>
          {activity.length === 0 ? (
            <p className="farmer-empty-text">{t.dashboard.noActivity}</p>
          ) : (
            <ul className="farmer-activity-list">
              {activity.map(item => {
                const Icon = activityTypeIcons[item.type] || Sprout;
                return (
                  <li key={item.id} className="farmer-activity-item">
                    <div className={`farmer-activity-dot farmer-activity-dot--${item.type}`}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <p className="farmer-activity-text">{item.description}</p>
                      <p className="farmer-activity-time">{item.time}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>

        {/* Season Advisory */}
        <Card padding="lg" className="farmer-advisory-card">
          <h3 className="farmer-card-title">
            <Cloud size={20} /> {t.dashboard.seasonAdvisory}
          </h3>
          <div className="farmer-advisory-content">
            <Sprout size={40} className="farmer-advisory-icon" />
            <p className="farmer-advisory-text">
              {farmer?.cropSeason?.includes('Rabi')
                ? t.dashboard.rabiAdvice
                : t.dashboard.kharifAdvice}
            </p>
          </div>
          {crops && (
            <div className="farmer-advisory-health">
              <span>🌾 {crops.cropName}</span>
              <Badge
                variant={crops.healthStatus === 'good' ? 'success' : crops.healthStatus === 'fair' ? 'warning' : 'error'}
                size="sm"
              >
                {t.crops[`health${crops.healthStatus.charAt(0).toUpperCase() + crops.healthStatus.slice(1)}`]}
                {' '}{crops.healthScore}%
              </Badge>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
