import { Wheat, Droplets, TrendingUp, Bug, Lightbulb } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getFarmerIdForUser, farmerCrops } from '../../data/farmerMockData';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const healthColors = {
  good: 'var(--color-success)',
  fair: 'var(--color-warning)',
  atRisk: 'var(--color-error)',
};

export default function MyCrops() {
  const { user } = useAuth();
  const { t } = useLanguage();

  const farmerId = getFarmerIdForUser(user?.username);
  const crop = farmerCrops[farmerId];

  if (!crop) {
    return (
      <div className="farmer-page-empty">
        <Wheat size={64} strokeWidth={1.2} />
        <h2>No crop data available</h2>
      </div>
    );
  }

  const healthKey = `health${crop.healthStatus.charAt(0).toUpperCase() + crop.healthStatus.slice(1)}`;
  const healthColor = healthColors[crop.healthStatus];

  return (
    <div className="farmer-crops">
      {/* ── Current Crop Card ── */}
      <Card padding="lg" className="farmer-crop-main">
        <div className="farmer-crop-main__header">
          <div className="farmer-crop-main__icon" style={{ color: healthColor, backgroundColor: `${healthColor}15` }}>
            <Wheat size={48} strokeWidth={1.5} />
          </div>
          <div>
            <h2 className="farmer-crop-main__name">{crop.cropName}</h2>
            <p className="farmer-crop-main__meta">
              {t.crops.area}: {crop.area} · {t.crops.season}: {crop.season}
            </p>
          </div>
        </div>
        <div className="farmer-crop-main__health">
          <span className="farmer-crop-main__score-label">{t.crops.healthScore}</span>
          <div className="farmer-crop-health-ring" style={{ '--health-color': healthColor, '--health-percent': crop.healthScore }}>
            <svg viewBox="0 0 120 120" className="farmer-health-svg">
              <circle cx="60" cy="60" r="52" className="farmer-health-bg" />
              <circle
                cx="60" cy="60" r="52"
                className="farmer-health-fill"
                style={{
                  strokeDasharray: `${(crop.healthScore / 100) * 327} 327`,
                  stroke: healthColor,
                }}
              />
            </svg>
            <div className="farmer-health-ring-text">
              <span className="farmer-health-ring-value">{crop.healthScore}%</span>
              <Badge variant={crop.healthStatus === 'good' ? 'success' : crop.healthStatus === 'fair' ? 'warning' : 'error'} size="sm">
                {t.crops[healthKey]}
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* ── Health Indicators ── */}
      <div className="farmer-crops__indicators">
        <Card padding="md" className="farmer-indicator-card">
          <div className="farmer-indicator-card__icon">
            <Droplets size={28} />
          </div>
          <span className="farmer-indicator-card__label">{t.crops.soilMoisture}</span>
          <div className="farmer-indicator-bar">
            <div
              className="farmer-indicator-bar__fill"
              style={{
                width: `${crop.indicators.soilMoisture}%`,
                backgroundColor: crop.indicators.soilMoisture > 60 ? 'var(--color-accent-blue)' : 'var(--color-warning)',
              }}
            />
          </div>
          <span className="farmer-indicator-card__value">{crop.indicators.soilMoisture}%</span>
        </Card>

        <Card padding="md" className="farmer-indicator-card">
          <div className="farmer-indicator-card__icon" style={{ color: 'var(--color-success)' }}>
            <TrendingUp size={28} />
          </div>
          <span className="farmer-indicator-card__label">{t.crops.growthRate}</span>
          <div className="farmer-indicator-bar">
            <div
              className="farmer-indicator-bar__fill"
              style={{
                width: `${crop.indicators.growthRate}%`,
                backgroundColor: crop.indicators.growthRate > 70 ? 'var(--color-success)' : 'var(--color-warning)',
              }}
            />
          </div>
          <span className="farmer-indicator-card__value">{crop.indicators.growthRate}%</span>
        </Card>

        <Card padding="md" className="farmer-indicator-card">
          <div className="farmer-indicator-card__icon" style={{ color: 'var(--color-error)' }}>
            <Bug size={28} />
          </div>
          <span className="farmer-indicator-card__label">{t.crops.pestRisk}</span>
          <div className="farmer-indicator-bar">
            <div
              className="farmer-indicator-bar__fill"
              style={{
                width: `${crop.indicators.pestRisk}%`,
                backgroundColor: crop.indicators.pestRisk > 40 ? 'var(--color-error)' : 'var(--color-success)',
              }}
            />
          </div>
          <span className="farmer-indicator-card__value">{crop.indicators.pestRisk}%</span>
        </Card>
      </div>

      {/* ── Advisory ── */}
      <Card padding="lg" className="farmer-crops__advisory">
        <h3 className="farmer-card-title">
          <Lightbulb size={20} /> {t.crops.advisory}
        </h3>
        <ul className="farmer-advisory-list">
          {crop.advisories.map((advice, i) => (
            <li key={i} className="farmer-advisory-item">
              <span className="farmer-advisory-bullet">💡</span>
              <span>{advice}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
