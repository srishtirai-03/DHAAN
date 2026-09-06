// ============================================================
// DHAAN — Archive Calendar Mock Data
// Monthly crop photo entries with GPS, stages, and events
// ============================================================

export const ARCHIVE_MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const ARCHIVE_STAGES = [
  { id: 'sowing', label: 'Sowing', color: '#537E37' },
  { id: 'germination', label: 'Germination', color: '#6B8E23' },
  { id: 'vegetative', label: 'Vegetative', color: '#2E8B57' },
  { id: 'flowering', label: 'Flowering', color: '#CD853F' },
  { id: 'grainFill', label: 'Grain Fill', color: '#DAA520' },
  { id: 'harvest', label: 'Harvest', color: '#8B4513' },
];

export const EVENT_TYPES = [
  { id: 'photo', label: 'Photo Uploaded', color: '#537E37', dotClass: 'archive-dot--photo' },
  { id: 'stage', label: 'Stage Update', color: '#6B8E23', dotClass: 'archive-dot--stage' },
  { id: 'weather', label: 'Weather Event', color: '#DAA520', dotClass: 'archive-dot--weather' },
  { id: 'insurance', label: 'Insurance Activity', color: '#18381c', dotClass: 'archive-dot--insurance' },
];

// ── Calendar entries (keyed by "YYYY-MM-DD") ────────────────
// Each entry can have multiple events/photos for that day
export const calendarEntries = {
  // === FMR-001 Wheat (Rabi 2025-26) ===
  '2025-11-20': {
    farmerId: 'FMR-001',
    events: [
      { type: 'photo', stage: 'sowing', image: '/crops/wheat.jpg', gps: { lat: 25.3176, lng: 82.9739 }, time: '06:14 AM IST', notes: 'Wheat seeds sowed in all 4.8 acres.', photos: 2 },
      { type: 'stage', stage: 'sowing', notes: 'Sowing stage started' },
    ],
  },
  '2025-12-05': {
    farmerId: 'FMR-001',
    events: [
      { type: 'photo', stage: 'germination', image: '/crops/wheat.jpg', gps: { lat: 25.3177, lng: 82.9740 }, time: '07:22 AM IST', notes: 'Good germination across the field.', photos: 1 },
      { type: 'stage', stage: 'germination', notes: 'Germination confirmed — 94% emergence' },
    ],
  },
  '2025-12-25': {
    farmerId: 'FMR-001',
    events: [
      { type: 'photo', stage: 'vegetative', image: '/crops/wheat.jpg', gps: { lat: 25.3175, lng: 82.9738 }, time: '10:30 AM IST', notes: 'Healthy vegetative growth.', photos: 3 },
    ],
  },
  '2026-01-10': {
    farmerId: 'FMR-001',
    events: [
      { type: 'weather', notes: 'Heavy fog — 48 hours low visibility', stage: null },
    ],
  },
  '2026-01-20': {
    farmerId: 'FMR-001',
    events: [
      { type: 'photo', stage: 'vegetative', image: '/crops/wheat.jpg', gps: { lat: 25.3178, lng: 82.9741 }, time: '01:05 PM IST', notes: 'Strong tillering phase. Applied urea.', photos: 2 },
    ],
  },
  '2026-02-15': {
    farmerId: 'FMR-001',
    events: [
      { type: 'photo', stage: 'flowering', image: '/crops/wheat.jpg', gps: { lat: 25.3176, lng: 82.9739 }, time: '08:42 AM IST', notes: 'Wheat flowering stage. Heads emerging.', photos: 2 },
      { type: 'stage', stage: 'flowering', notes: 'Flowering stage reached' },
    ],
  },
  '2026-02-28': {
    farmerId: 'FMR-001',
    events: [
      { type: 'weather', notes: 'Unseasonal rain — 32mm precipitation', stage: null },
    ],
  },
  '2026-03-10': {
    farmerId: 'FMR-001',
    events: [
      { type: 'photo', stage: 'grainFill', image: '/crops/wheat.jpg', gps: { lat: 25.3174, lng: 82.9737 }, time: '10:33 AM IST', notes: 'Grain filling in progress.', photos: 2 },
      { type: 'insurance', notes: 'Insurance verification completed — Claim audit passed' },
    ],
  },
  '2026-03-25': {
    farmerId: 'FMR-001',
    events: [
      { type: 'insurance', notes: 'Policy renewal reminder sent', stage: null },
    ],
  },

  // === FMR-002 Rice/Maize (Kharif 2025) ===
  '2025-07-01': {
    farmerId: 'FMR-002',
    events: [
      { type: 'photo', stage: 'sowing', image: '/crops/rice.jpg', gps: { lat: 25.6093, lng: 85.1376 }, time: '06:30 AM IST', notes: 'Maize sowing completed on rented land.', photos: 2 },
    ],
  },
  '2025-07-20': {
    farmerId: 'FMR-002',
    events: [
      { type: 'photo', stage: 'germination', image: '/crops/rice.jpg', gps: { lat: 25.6094, lng: 85.1377 }, time: '07:45 AM IST', notes: 'Uneven germination in patches.', photos: 1 },
    ],
  },
  '2025-08-15': {
    farmerId: 'FMR-002',
    events: [
      { type: 'photo', stage: 'vegetative', image: '/crops/rice.jpg', gps: { lat: 25.6092, lng: 85.1375 }, time: '09:15 AM IST', notes: 'Vegetative growth moderate.', photos: 2 },
      { type: 'weather', notes: 'Monsoon heavy rain — 68mm', stage: null },
    ],
  },

  // === FMR-003 Sugarcane (Annual 2025-26) ===
  '2025-02-01': {
    farmerId: 'FMR-003',
    events: [
      { type: 'photo', stage: 'sowing', image: '/crops/sugarcane.jpg', gps: { lat: 26.8467, lng: 80.9462 }, time: '07:00 AM IST', notes: 'Sugarcane sets planted.', photos: 3 },
    ],
  },
  '2025-03-15': {
    farmerId: 'FMR-003',
    events: [
      { type: 'photo', stage: 'germination', image: '/crops/sugarcane.jpg', gps: { lat: 26.8468, lng: 80.9463 }, time: '08:30 AM IST', notes: 'Cane sprouting well.', photos: 1 },
    ],
  },
};

// ── Photo archive gallery items (flat list for grid display) ──
export const archivePhotos = [
  { id: 'AP001', date: '2026-03-10', stage: 'grainFill', image: '/crops/wheat.jpg', location: 'Varanasi, UP', crop: 'Wheat', photos: 2, gps: { lat: 25.3174, lng: 82.9737 } },
  { id: 'AP002', date: '2026-02-15', stage: 'flowering', image: '/crops/wheat.jpg', location: 'Varanasi, UP', crop: 'Wheat', photos: 2, gps: { lat: 25.3176, lng: 82.9739 } },
  { id: 'AP003', date: '2026-01-20', stage: 'vegetative', image: '/crops/wheat.jpg', location: 'Varanasi, UP', crop: 'Wheat', photos: 2, gps: { lat: 25.3178, lng: 82.9741 } },
  { id: 'AP004', date: '2025-12-25', stage: 'vegetative', image: '/crops/wheat.jpg', location: 'Varanasi, UP', crop: 'Wheat', photos: 3, gps: { lat: 25.3175, lng: 82.9738 } },
  { id: 'AP005', date: '2025-12-05', stage: 'germination', image: '/crops/wheat.jpg', location: 'Varanasi, UP', crop: 'Wheat', photos: 1, gps: { lat: 25.3177, lng: 82.9740 } },
  { id: 'AP006', date: '2025-11-20', stage: 'sowing', image: '/crops/wheat.jpg', location: 'Varanasi, UP', crop: 'Wheat', photos: 2, gps: { lat: 25.3176, lng: 82.9739 } },
  { id: 'AP007', date: '2025-08-15', stage: 'vegetative', image: '/crops/rice.jpg', location: 'Patna, Bihar', crop: 'Maize', photos: 2, gps: { lat: 25.6092, lng: 85.1375 } },
  { id: 'AP008', date: '2025-07-20', stage: 'germination', image: '/crops/rice.jpg', location: 'Patna, Bihar', crop: 'Maize', photos: 1, gps: { lat: 25.6094, lng: 85.1377 } },
  { id: 'AP009', date: '2025-07-01', stage: 'sowing', image: '/crops/rice.jpg', location: 'Patna, Bihar', crop: 'Maize', photos: 2, gps: { lat: 25.6093, lng: 85.1376 } },
  { id: 'AP010', date: '2025-03-15', stage: 'germination', image: '/crops/sugarcane.jpg', location: 'Lucknow, UP', crop: 'Sugarcane', photos: 1, gps: { lat: 26.8468, lng: 80.9463 } },
  { id: 'AP011', date: '2025-02-01', stage: 'sowing', image: '/crops/sugarcane.jpg', location: 'Lucknow, UP', crop: 'Sugarcane', photos: 3, gps: { lat: 26.8467, lng: 80.9462 } },
];

// Helper: get entries for a specific month (0-indexed)
export function getEntriesForMonth(year, month) {
  const prefix = `${year}-${String(month + 1).padStart(2, '0')}`;
  const result = {};
  for (const [key, value] of Object.entries(calendarEntries)) {
    if (key.startsWith(prefix)) {
      result[key] = value;
    }
  }
  return result;
}

// Helper: get the day of week (0=Mon) for the first day of a month
export function getFirstDayOfMonth(year, month) {
  const d = new Date(year, month, 1).getDay();
  return d === 0 ? 6 : d - 1; // Convert Sun=0 to Mon=0
}

// Helper: get days in a month
export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
