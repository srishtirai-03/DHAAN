import { useState } from 'react';
import {
  Camera, Upload, CheckCircle2, Clock, X,
  Sprout, Wheat, Leaf, Sun, Flower2, Scissors
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getFarmerIdForUser, farmerTimeline } from '../../data/farmerMockData';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import PermissionGate from '../../components/common/PermissionGate';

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
  const [selectedStage, setSelectedStage] = useState('');
  const [notes, setNotes] = useState('');

  const farmerId = getFarmerIdForUser(user?.username);
  const timeline = farmerTimeline[farmerId] || [];

  const stageKeys = Object.keys(t.timeline.stages);

  const handleUpload = (e) => {
    e.preventDefault();
    // Mock upload — just close modal
    setShowModal(false);
    setSelectedStage('');
    setNotes('');
  };

  return (
    <div className="farmer-timeline">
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

                  {/* Photo placeholder */}
                  <div className="farmer-timeline__photo">
                    <div className="farmer-timeline__photo-placeholder" style={{ borderColor: stageColor }}>
                      <StageIcon size={40} style={{ color: stageColor, opacity: 0.4 }} />
                    </div>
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
        <div className="farmer-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="farmer-modal" onClick={e => e.stopPropagation()}>
            <div className="farmer-modal__header">
              <h2><Upload size={22} /> {t.timeline.uploadTitle}</h2>
              <button className="farmer-modal__close" onClick={() => setShowModal(false)}>
                <X size={24} />
              </button>
            </div>
            <form className="farmer-modal__body" onSubmit={handleUpload}>
              {/* File picker placeholder */}
              <div className="farmer-upload-zone">
                <Camera size={48} strokeWidth={1.2} />
                <p>{t.timeline.uploadNew}</p>
                <span>Click or drag to upload</span>
              </div>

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

              <Button variant="primary" size="lg" fullWidth icon={Upload} type="submit">
                {t.timeline.submitUpload}
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
