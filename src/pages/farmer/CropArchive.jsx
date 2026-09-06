import { useState, useMemo } from 'react';
import {
  Calendar, ChevronLeft, ChevronRight, MapPin, Camera,
  Clock, Filter, Sprout, Leaf, Wheat, Flower2, Sun, Scissors,
  ShieldCheck, CloudRain, Shield
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getFarmerIdForUser } from '../../data/farmerMockData';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import {
  ARCHIVE_STAGES, EVENT_TYPES, archivePhotos,
  calendarEntries, getFirstDayOfMonth, getDaysInMonth
} from '../../data/archiveCalendarData';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['M','T','W','T','F','S','S'];

const stageIcons = {
  sowing: Sprout, germination: Leaf, vegetative: Wheat,
  flowering: Flower2, grainFill: Sun, harvest: Scissors,
};

const eventIcons = {
  photo: Camera, stage: Sprout, weather: CloudRain, insurance: Shield,
};

export default function CropArchive() {
  const { user } = useAuth();
  const farmerId = getFarmerIdForUser(user?.username);

  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(2); // March (0-indexed)
  const [selectedDay, setSelectedDay] = useState(10); // March 10
  const [stageFilter, setStageFilter] = useState('all');

  // ── Calendar data ─────────────────────────────────────────
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const daysInPrevMonth = getDaysInMonth(currentYear, currentMonth === 0 ? 11 : currentMonth - 1);

  // Build the calendar grid
  const calendarDays = useMemo(() => {
    const days = [];
    // Previous month tail
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: daysInPrevMonth - i, current: false, key: `prev-${i}` });
    }
    // Current month
    for (let d = 1; d <= daysInMonth; d++) {
      const dateKey = `${currentYear}-${String(currentMonth + 1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
      const entry = calendarEntries[dateKey];
      days.push({ day: d, current: true, key: dateKey, entry });
    }
    return days;
  }, [currentYear, currentMonth, firstDay, daysInMonth, daysInPrevMonth]);

  // Selected day entry
  const selectedDateKey = `${currentYear}-${String(currentMonth + 1).padStart(2,'0')}-${String(selectedDay).padStart(2,'0')}`;
  const selectedEntry = calendarEntries[selectedDateKey];

  // Filtered photos
  const filteredPhotos = useMemo(() => {
    let photos = archivePhotos;
    if (stageFilter !== 'all') {
      photos = photos.filter(p => p.stage === stageFilter);
    }
    return photos;
  }, [stageFilter]);

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
    setSelectedDay(1);
  };

  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
    setSelectedDay(1);
  };

  function getEventDot(entry) {
    if (!entry?.events) return null;
    const types = entry.events.map(e => e.type);
    if (types.includes('photo')) return 'archive-dot--photo';
    if (types.includes('insurance')) return 'archive-dot--insurance';
    if (types.includes('weather')) return 'archive-dot--weather';
    if (types.includes('stage')) return 'archive-dot--stage';
    return null;
  }

  return (
    <div className="archive-page">
      {/* ── Month Navigator ────────────────────────────── */}
      <div className="archive-month-nav">
        <button className="archive-month-btn" onClick={prevMonth} aria-label="Previous month">
          <ChevronLeft size={20} />
        </button>
        <div className="archive-month-label">
          <Calendar size={18} />
          <span>{MONTHS[currentMonth]} {currentYear}</span>
        </div>
        <button className="archive-month-btn" onClick={nextMonth} aria-label="Next month">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* ── Calendar Grid ──────────────────────────────── */}
      <Card padding="md" className="archive-calendar">
        <div className="archive-cal-days-header">
          {DAYS.map((d, i) => (
            <span key={i} className="archive-cal-day-label">{d}</span>
          ))}
        </div>
        <div className="archive-cal-grid">
          {calendarDays.map((cell) => {
            const isSelected = cell.current && cell.day === selectedDay;
            const dotClass = cell.entry ? getEventDot(cell.entry) : null;
            return (
              <button
                key={cell.key}
                className={`archive-cal-cell ${!cell.current ? 'archive-cal-cell--other' : ''} ${isSelected ? 'archive-cal-cell--selected' : ''} ${dotClass ? 'archive-cal-cell--has-event' : ''}`}
                onClick={() => cell.current && setSelectedDay(cell.day)}
                disabled={!cell.current}
              >
                <span className="archive-cal-num">{cell.day}</span>
                {dotClass && <span className={`archive-dot ${dotClass}`} />}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="archive-legend">
          {EVENT_TYPES.map(et => (
            <div key={et.id} className="archive-legend-item">
              <span className={`archive-dot ${et.dotClass}`} />
              <span>{et.label}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* ── Selected Day Detail ────────────────────────── */}
      {selectedEntry && (
        <Card padding="md" className="archive-day-detail">
          <div className="archive-day-detail__header">
            <span className="archive-day-detail__date">
              {selectedDay} {MONTHS[currentMonth]} {currentYear}
            </span>
            <Badge variant="brand" size="sm">{selectedEntry.events.length} events</Badge>
          </div>

          {selectedEntry.events.map((evt, i) => {
            const EvtIcon = eventIcons[evt.type] || Camera;
            const StageIcon = evt.stage ? (stageIcons[evt.stage] || Sprout) : null;
            return (
              <div key={i} className="archive-event-card">
                <div className="archive-event-card__icon-wrap">
                  <EvtIcon size={18} />
                </div>
                <div className="archive-event-card__content">
                  <div className="archive-event-card__top">
                    {evt.stage && (
                      <Badge variant="brand" size="sm">
                        {ARCHIVE_STAGES.find(s => s.id === evt.stage)?.label || evt.stage}
                      </Badge>
                    )}
                    {evt.time && <span className="archive-event-card__time">{evt.time}</span>}
                  </div>
                  <p className="archive-event-card__notes">{evt.notes}</p>

                  {evt.image && (
                    <div className="archive-event-card__photo">
                      <img src={evt.image} alt={evt.notes} />
                      {evt.gps && (
                        <div className="archive-event-card__geo">
                          <ShieldCheck size={11} />
                          <span>Geo-Tagged</span>
                          <MapPin size={11} />
                          <span>{evt.gps.lat.toFixed(4)}°N, {evt.gps.lng.toFixed(4)}°E</span>
                        </div>
                      )}
                      {evt.photos && (
                        <span className="archive-event-card__photo-count">
                          <Camera size={12} /> {evt.photos} photos
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </Card>
      )}

      {/* ── Filter Strip ───────────────────────────────── */}
      <div className="archive-filters">
        <button
          className={`archive-filter-chip ${stageFilter === 'all' ? 'archive-filter-chip--active' : ''}`}
          onClick={() => setStageFilter('all')}
        >
          All Stages
        </button>
        {ARCHIVE_STAGES.map(s => (
          <button
            key={s.id}
            className={`archive-filter-chip ${stageFilter === s.id ? 'archive-filter-chip--active' : ''}`}
            onClick={() => setStageFilter(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* ── Photo Archive Grid ─────────────────────────── */}
      <div className="archive-grid-header">
        <Camera size={18} />
        <h2>Photo Archive</h2>
        <span className="archive-grid-count">{filteredPhotos.length} entries</span>
      </div>

      <div className="archive-photo-grid">
        {filteredPhotos.map(photo => {
          const StageIcon = stageIcons[photo.stage] || Sprout;
          return (
            <div key={photo.id} className="archive-photo-card">
              <div className="archive-photo-card__img-wrap">
                <img src={photo.image} alt={`${photo.crop} — ${photo.stage}`} />
                <div className="archive-photo-card__overlay">
                  <Badge variant="brand" size="sm">
                    {ARCHIVE_STAGES.find(s => s.id === photo.stage)?.label}
                  </Badge>
                </div>
                <div className="archive-photo-card__geo-strip">
                  <ShieldCheck size={10} />
                  <span>{photo.gps.lat.toFixed(4)}°N</span>
                </div>
              </div>
              <div className="archive-photo-card__info">
                <span className="archive-photo-card__date">{photo.date}</span>
                <span className="archive-photo-card__location">
                  <MapPin size={12} /> {photo.location}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
