import {
  Wheat, CloudRain, Bug, ShoppingCart, Sun, Droplets, AlertTriangle
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { cropHealthByDistrict, weatherAlerts, procurementData } from '../../data/govMockData';
import Card from '../../components/ui/Card';

const healthColors = {
  good: 'var(--color-success)',
  fair: 'var(--color-warning)',
  atRisk: 'var(--color-error)',
};

const healthLabels = {
  good: '🟢 Good',
  fair: '🟡 Fair',
  atRisk: '🔴 At Risk',
};

const severityIcons = {
  'Heavy Rain': CloudRain,
  'Dry Spell': Sun,
  'Pest Outbreak': Bug,
};

export default function CropIntelligence() {
  const { t } = useLanguage();

  return (
    <div className="gov-dashboard">
      <div className="gov-page-header">
        <h1>{t.gov.cropIntelligence}</h1>
        <p>Real-time crop health, weather advisories &amp; procurement status</p>
      </div>

      {/* Crop Health Grid */}
      <Card>
        <h3 className="farmer-card-title">
          <Wheat size={20} />
          {t.gov.cropHealthMap}
        </h3>
        <div className="gov-crop-health-grid">
          {cropHealthByDistrict.map((c, i) => (
            <div className="gov-crop-card" key={i}>
              <div className="gov-crop-card__header">
                <span className="gov-crop-card__district">{c.district}</span>
                <span className="gov-crop-card__crop">{c.crop}</span>
              </div>
              <div className="gov-crop-card__bar-area">
                <div className="gov-crop-card__bar">
                  <div
                    className="gov-crop-card__bar-fill"
                    style={{ width: `${c.health}%`, background: healthColors[c.status] }}
                  />
                </div>
                <span className="gov-crop-card__score" style={{ color: healthColors[c.status] }}>
                  {c.health}%
                </span>
              </div>
              <span className="gov-crop-card__status">{healthLabels[c.status]}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="gov-dashboard__row">
        {/* Weather Alerts */}
        <Card>
          <h3 className="farmer-card-title">
            <CloudRain size={20} />
            {t.gov.weatherAdvisory}
          </h3>
          <div className="gov-weather-list">
            {weatherAlerts.map(alert => {
              const Icon = severityIcons[alert.type] || AlertTriangle;
              return (
                <div className="gov-weather-item" key={alert.id}>
                  <div className="gov-weather-item__icon" style={{
                    background: alert.severity === 'High' ? 'rgba(198,40,40,0.1)' : 'rgba(230,168,23,0.1)',
                    color: alert.severity === 'High' ? 'var(--color-error)' : 'var(--color-warning)',
                  }}>
                    <Icon size={20} />
                  </div>
                  <div className="gov-weather-item__info">
                    <div className="gov-weather-item__header">
                      <span className="gov-weather-item__type">{alert.type}</span>
                      <span className={`gov-priority gov-priority--${alert.severity.toLowerCase()}`}>
                        {alert.severity}
                      </span>
                    </div>
                    <p className="gov-weather-item__region">{alert.region}</p>
                    <p className="gov-weather-item__advisory">{alert.advisory}</p>
                    <span className="gov-weather-item__date">{alert.date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Procurement Readiness */}
        <Card>
          <h3 className="farmer-card-title">
            <ShoppingCart size={20} />
            {t.gov.procurementStatus}
          </h3>
          <div className="gov-procurement-list">
            {procurementData.map((p, i) => (
              <div className="gov-procurement-item" key={i}>
                <div className="gov-procurement-item__header">
                  <span className="gov-procurement-item__crop">{p.crop}</span>
                  <span className="gov-procurement-item__msp">{p.msp}</span>
                </div>
                <div className="gov-procurement-item__bar-row">
                  <div className="farmer-progress-bar">
                    <div
                      className="farmer-progress-bar__fill"
                      style={{
                        width: `${p.readiness}%`,
                        background: p.readiness >= 80 ? 'var(--color-success)' : p.readiness >= 60 ? 'var(--color-warning)' : 'var(--color-error)',
                      }}
                    />
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, minWidth: 36 }}>{p.readiness}%</span>
                </div>
                <div className="gov-procurement-item__mandi">
                  {p.mandiAvailable
                    ? <span style={{ color: 'var(--color-success)', fontSize: '0.8rem' }}>✓ Mandi Available</span>
                    : <span style={{ color: 'var(--color-error)', fontSize: '0.8rem' }}>✗ Mandi Not Available</span>
                  }
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
