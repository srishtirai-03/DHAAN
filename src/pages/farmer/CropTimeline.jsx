import { useState, useCallback } from 'react';
import {
  Camera, CheckCircle2, Clock, X, MapPin,
  Sprout, Wheat, Leaf, Sun, Flower2, Scissors, ShieldCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getFarmerIdForUser, farmerTimeline } from '../../data/farmerMockData';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import PermissionGate from '../../components/common/PermissionGate';
import SmartCamera from '../../components/camera/SmartCamera';

const stageIcons = {
  sowing: Sprout,
  germination: Leaf,
  vegetative: Wheat,
  flowering: Flower2,
  grainFill: Sun,
  harvest: Scissors,
};

const stageColors = {
  sowing: 'var(--color-brand)',
  germination: 'var(--color-success)',
  vegetative: 'var(--color-accent-blue)',
  flowering: 'var(--color-accent-terracotta)',
  grainFill: 'var(--color-warning)',
  harvest: 'var(--color-brand)',
};

export default function CropTimeline() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [showModal, setShowModal] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const [selectedStage, setSelectedStage] = useState('');
  const [notes, setNotes] = useState('');

  const farmerId = getFarmerIdForUser(user?.username);
  const timeline = farmerTimeline[farmerId] || [];

  const stageKeys = Object.keys(t.timeline.stages);

  const handleCameraCapture = useCallback((imageUrl) => {
    setCapturedImage(imageUrl);
    setShowCamera(false);
  }, []);

  const handleUpload = (e) => {
    e.preventDefault();
    // Mock upload — just close modal
    setShowModal(false);
    setSelectedStage('');
    setNotes('');
    setCapturedImage(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedStage('');
    setNotes('');
    setCapturedImage(null);
  };

  return (
    <div className="farmer-timeline">
      {/* Camera overlay */}
      {showCamera && (
        <SmartCamera
          onCapture={handleCameraCapture}
          onClose={() => setShowCamera(false)}
          showGuide={true}
          voiceEnabled={false}
          lang="en"
        />
      )}

      {/* Upload CTA */}
      <div className="farmer-timeline__header">
        <PermissionGate action="upload photos">
          <Button
            variant="primary"
            size="lg"
            icon={Camera}
            onClick={() => setShowModal(true)}
          >
            {t.timeline.uploadNew}
          </Button>
        </PermissionGate>
      </div>

      {/* Timeline */}
      {timeline.length === 0 ? (
        <Card padding="lg" className="farmer-timeline__empty">
          <Camera size={64} strokeWidth={1.2} />
          <p>{t.timeline.noPhotos}</p>
        </Card>
      ) : (
        <div className="farmer-timeline__list">
          {[...timeline].reverse().map((entry, i) => {
            const StageIcon = stageIcons[entry.stage] || Sprout;
            const stageColor = stageColors[entry.stage] || 'var(--color-brand)';
            const hasImage = !!entry.image;
            const hasGps = !!entry.gps;
            return (
              <div key={entry.id} className="farmer-timeline__item">
                {/* Timeline line */}
                <div className="farmer-timeline__line-area">
                  <div
                    className="farmer-timeline__dot"
                    style={{ backgroundColor: stageColor }}
                  >
                    <StageIcon size={18} color="#fff" />
                  </div>
                  {i < timeline.length - 1 && <div className="farmer-timeline__line" />}
                </div>

                {/* Card */}
                <Card padding="md" hover className="farmer-timeline__card">
                  <div className="farmer-timeline__card-header">
                    <Badge
                      variant={entry.stage === 'harvest' ? 'success' : 'brand'}
                      size="sm"
                    >
                      {t.timeline.stages[entry.stage] || entry.stage}
                    </Badge>
                    <span className="farmer-timeline__date">{entry.date}</span>
                  </div>

                  {/* Photo — real image with geo overlay or placeholder fallback */}
                  <div className="farmer-timeline__photo">
                    {hasImage ? (
                      <div className="ft-photo-real">
                        <img src={entry.image} alt={`${entry.stage} — ${entry.date}`} className="ft-photo-img" />
                        <div className="ft-photo-overlay">
                          <Badge variant="brand" size="sm" className="ft-photo-stage-badge">
                            {t.timeline.stages[entry.stage] || entry.stage}
                          </Badge>
                        </div>
                        {hasGps && (
                          <div className="ft-photo-geo-strip">
                            <span className="ft-geo-badge">
                              <ShieldCheck size={12} />
                              <span>Geo-Tagged</span>
                            </span>
                            <span className="ft-geo-coords">
                              <MapPin size={11} />
                              {entry.gps.lat.toFixed(4)}°N, {entry.gps.lng.toFixed(4)}°E
                            </span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="farmer-timeline__photo-placeholder" style={{ borderColor: stageColor }}>
                        <StageIcon size={40} style={{ color: stageColor, opacity: 0.4 }} />
                      </div>
                    )}
                  </div>

                  {entry.notes && (
                    <p className="farmer-timeline__notes">{entry.notes}</p>
                  )}

                  <div className="farmer-timeline__badges">
                    {entry.aiChecked && (
                      <span className="farmer-timeline__check farmer-timeline__check--ai">
                        <CheckCircle2 size={14} /> {t.timeline.aiChecked}
                      </span>
                    )}
                    {entry.agentVerified && (
                      <span className="farmer-timeline__check farmer-timeline__check--agent">
                        <CheckCircle2 size={14} /> {t.timeline.agentVerified}
                      </span>
                    )}
                    {!entry.aiChecked && !entry.agentVerified && (
                      <span className="farmer-timeline__check farmer-timeline__check--pending">
                        <Clock size={14} /> {t.timeline.pendingReview}
                      </span>
                    )}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      )}

      {/* Upload Modal */}
      {showModal && (
        <div className="farmer-modal-overlay" onClick={handleCloseModal}>
          <div className="farmer-modal" onClick={e => e.stopPropagation()}>
            <div className="farmer-modal__header">
              <h2><Camera size={22} /> {t.timeline.uploadTitle}</h2>
              <button className="farmer-modal__close" onClick={handleCloseModal}>
                <X size={24} />
              </button>
            </div>
            <form className="farmer-modal__body" onSubmit={handleUpload}>
              {/* Camera capture area */}
              {capturedImage ? (
                <div className="ft-capture-preview">
                  <img src={capturedImage} alt="Captured field" className="ft-preview-img" />
                  <button
                    type="button"
                    className="ft-retake-btn"
                    onClick={() => { setCapturedImage(null); setShowCamera(true); }}
                  >
                    <Camera size={16} />
                    <span>Retake</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="ft-open-camera-btn"
                  onClick={() => setShowCamera(true)}
                >
                  <div className="ft-camera-icon-wrap">
                    <Camera size={36} strokeWidth={1.2} />
                  </div>
                  <span className="ft-camera-label">Open Camera</span>
                  <span className="ft-camera-sub">Take a live photo with AI guidance</span>
                </button>
              )}

              {/* Stage selector */}
              <label className="farmer-modal__label">{t.timeline.selectStage}</label>
              <div className="farmer-stage-picker">
                {stageKeys.map(key => {
                  const Icon = stageIcons[key] || Sprout;
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`farmer-stage-btn ${selectedStage === key ? 'farmer-stage-btn--active' : ''}`}
                      onClick={() => setSelectedStage(key)}
                    >
                      <Icon size={20} />
                      <span>{t.timeline.stages[key]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Notes */}
              <label className="farmer-modal__label">{t.timeline.addNotes}</label>
              <textarea
                className="farmer-modal__textarea"
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder={t.timeline.notesPlaceholder}
                rows={3}
              />

              <Button
                variant="primary"
                size="lg"
                fullWidth
                icon={Camera}
                type="submit"
                disabled={!capturedImage || !selectedStage}
              >
                {t.timeline.submitUpload}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
