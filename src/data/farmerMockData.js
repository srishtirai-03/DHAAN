// ============================================================
// DHAAN — Farmer Portal Mock Data
// Links to existing farmer records in mockData.js via farmerId.
// ============================================================

/**
 * Maps a mock user (from users.json) to their farmer record (from mockData.js).
 * owner: ramesh_owner → FMR-001 (Ramesh Kumar)
 * renter: sunita_renter → FMR-002 (Sunita Devi)
 * agent: arjun_agent → FMR-003 (Arjun Singh)
 */
export const userFarmerMap = {
  ramesh_owner: 'FMR-001',
  sunita_renter: 'FMR-002',
  arjun_agent: 'FMR-003',
};

// ── Insurance Policies ──────────────────────────────────────
export const farmerInsurance = {
  'FMR-001': {
    policyId: 'PMFBY-UP-2025-001124',
    scheme: 'PMFBY (Pradhan Mantri Fasal Bima Yojana)',
    insuredCrop: 'Wheat',
    insuredArea: 4.8,
    coverageAmount: '₹2,40,000',
    premiumPaid: '₹4,800',
    season: 'Rabi 2025-26',
    status: 'Active',
    currentStage: 4, // 0-indexed: 0=Application, 1=DocVerification, 2=FieldInspection, 3=Approved, 4=PolicyActive, 5=ClaimSettlement
    stages: [
      { label: 'Application', date: '2025-10-15', done: true },
      { label: 'Document Verification', date: '2025-10-22', done: true },
      { label: 'Field Inspection', date: '2025-11-05', done: true },
      { label: 'Approved', date: '2025-11-12', done: true },
      { label: 'Policy Active', date: '2025-11-15', done: true },
      { label: 'Claim Settlement', date: null, done: false },
    ],
    documents: [
      { name: 'Land Ownership Proof', uploadDate: '2025-10-15', status: 'Verified' },
      { name: 'Aadhaar Card', uploadDate: '2025-10-15', status: 'Verified' },
      { name: 'Bank Passbook', uploadDate: '2025-10-16', status: 'Verified' },
      { name: 'Crop Sowing Certificate', uploadDate: '2025-10-20', status: 'Verified' },
    ],
    claims: [],
  },
  'FMR-002': {
    policyId: 'PMFBY-BR-2025-002231',
    scheme: 'PMFBY (Pradhan Mantri Fasal Bima Yojana)',
    insuredCrop: 'Maize',
    insuredArea: 3.0,
    coverageAmount: '₹1,50,000',
    premiumPaid: '₹3,000',
    season: 'Kharif 2025',
    status: 'Under Review',
    currentStage: 2,
    stages: [
      { label: 'Application', date: '2025-06-10', done: true },
      { label: 'Document Verification', date: '2025-06-18', done: true },
      { label: 'Field Inspection', date: null, done: false },
      { label: 'Approved', date: null, done: false },
      { label: 'Policy Active', date: null, done: false },
      { label: 'Claim Settlement', date: null, done: false },
    ],
    documents: [
      { name: 'Rent Agreement', uploadDate: '2025-06-10', status: 'Verified' },
      { name: 'Aadhaar Card', uploadDate: '2025-06-10', status: 'Verified' },
      { name: 'Bank Passbook', uploadDate: '2025-06-11', status: 'Pending' },
    ],
    claims: [
      { claimId: 'CLM-2024-BR-001', date: '2024-11-20', amount: '₹45,000', status: 'Settled' },
    ],
  },
  'FMR-003': {
    policyId: 'PMFBY-UP-2025-003345',
    scheme: 'PMFBY (Pradhan Mantri Fasal Bima Yojana)',
    insuredCrop: 'Sugarcane',
    insuredArea: 7.5,
    coverageAmount: '₹3,75,000',
    premiumPaid: '₹7,500',
    season: 'Annual 2025-26',
    status: 'Pending',
    currentStage: 1,
    stages: [
      { label: 'Application', date: '2025-01-15', done: true },
      { label: 'Document Verification', date: null, done: false },
      { label: 'Field Inspection', date: null, done: false },
      { label: 'Approved', date: null, done: false },
      { label: 'Policy Active', date: null, done: false },
      { label: 'Claim Settlement', date: null, done: false },
    ],
    documents: [
      { name: 'Land Ownership Proof', uploadDate: '2025-01-15', status: 'Pending' },
      { name: 'Aadhaar Card', uploadDate: '2025-01-15', status: 'Verified' },
    ],
    claims: [],
  },
};

// ── Crop Timeline (Photo Entries) ───────────────────────────
export const farmerTimeline = {
  'FMR-001': [
    { id: 'T001', date: '2025-11-20', stage: 'sowing', image: '/crops/wheat.jpg', gps: { lat: 25.3176, lng: 82.9739 }, notes: 'Wheat seeds sowed in all 4.8 acres.', aiChecked: true, agentVerified: true },
    { id: 'T002', date: '2025-12-05', stage: 'germination', image: '/crops/wheat.jpg', gps: { lat: 25.3177, lng: 82.9740 }, notes: 'Good germination across the field. Moisture levels adequate.', aiChecked: true, agentVerified: true },
    { id: 'T003', date: '2025-12-25', stage: 'vegetative', image: '/crops/wheat.jpg', gps: { lat: 25.3175, lng: 82.9738 }, notes: 'Healthy vegetative growth. No pest issues observed.', aiChecked: true, agentVerified: false },
    { id: 'T004', date: '2026-01-20', stage: 'vegetative', image: '/crops/wheat.jpg', gps: { lat: 25.3178, lng: 82.9741 }, notes: 'Strong tillering phase. Applied urea fertilizer.', aiChecked: true, agentVerified: true },
    { id: 'T005', date: '2026-02-15', stage: 'flowering', image: '/crops/wheat.jpg', gps: { lat: 25.3176, lng: 82.9739 }, notes: 'Wheat flowering stage reached. Heads emerging.', aiChecked: true, agentVerified: false },
    { id: 'T006', date: '2026-03-10', stage: 'grainFill', image: '/crops/wheat.jpg', gps: { lat: 25.3174, lng: 82.9737 }, notes: 'Grain filling in progress. Good kernel development.', aiChecked: false, agentVerified: false },
  ],
  'FMR-002': [
    { id: 'T101', date: '2025-07-01', stage: 'sowing', image: '/crops/rice.jpg', gps: { lat: 25.6093, lng: 85.1376 }, notes: 'Maize sowing completed on rented land.', aiChecked: true, agentVerified: true },
    { id: 'T102', date: '2025-07-20', stage: 'germination', image: '/crops/rice.jpg', gps: { lat: 25.6094, lng: 85.1377 }, notes: 'Uneven germination in patches. Re-sowed some areas.', aiChecked: true, agentVerified: true },
    { id: 'T103', date: '2025-08-15', stage: 'vegetative', image: '/crops/rice.jpg', gps: { lat: 25.6092, lng: 85.1375 }, notes: 'Vegetative growth moderate. Applied pesticide for stem borer.', aiChecked: true, agentVerified: false },
  ],
  'FMR-003': [
    { id: 'T201', date: '2025-02-01', stage: 'sowing', image: '/crops/sugarcane.jpg', gps: { lat: 26.8467, lng: 80.9462 }, notes: 'Sugarcane sets planted across 7.5 acres.', aiChecked: true, agentVerified: true },
    { id: 'T202', date: '2025-03-15', stage: 'germination', image: '/crops/sugarcane.jpg', gps: { lat: 26.8468, lng: 80.9463 }, notes: 'Cane sprouting well. Irrigated regularly.', aiChecked: true, agentVerified: false },
  ],
};

// ── Crop Health Data ────────────────────────────────────────
export const farmerCrops = {
  'FMR-001': {
    cropName: 'Wheat',
    area: '4.8 acres',
    season: 'Rabi 2025-26',
    healthScore: 85,
    healthStatus: 'good', // good | fair | atRisk
    indicators: {
      soilMoisture: 72,
      growthRate: 88,
      pestRisk: 15,
    },
    advisories: [
      'Water your wheat field every 3 days during grain fill stage.',
      'Monitor for yellow rust — spray fungicide if spots appear.',
      'Harvest expected in mid-April. Prepare threshing equipment.',
    ],
  },
  'FMR-002': {
    cropName: 'Rice',
    area: '3.0 acres',
    season: 'Kharif 2025',
    healthScore: 62,
    healthStatus: 'fair',
    indicators: {
      soilMoisture: 85,
      growthRate: 60,
      pestRisk: 42,
    },
    advisories: [
      'Current crop (Rice) differs from insured crop (Maize) — contact admin.',
      'Watch for brown planthopper in paddy fields.',
      'Maintain 5cm standing water during vegetative growth.',
    ],
  },
  'FMR-003': {
    cropName: 'Sugarcane',
    area: '7.5 acres',
    season: 'Annual 2025-26',
    healthScore: 38,
    healthStatus: 'atRisk',
    indicators: {
      soilMoisture: 45,
      growthRate: 40,
      pestRisk: 65,
    },
    advisories: [
      'Urgent: Increase irrigation — soil moisture critically low.',
      'Shoot borer detected — apply Carbofuran granules immediately.',
      'Contact your field agent for an emergency inspection.',
    ],
  },
};

// ── Farmer Notifications ────────────────────────────────────
export const farmerNotifications = {
  'FMR-001': [
    { id: 'N01', message: 'Your grain fill photo was verified by AI.', time: '2 hours ago', read: false },
    { id: 'N02', message: 'Insurance policy PMFBY-UP-2025-001124 is now active.', time: '3 days ago', read: true },
    { id: 'N03', message: 'Field agent verified your flowering photo.', time: '1 week ago', read: true },
  ],
  'FMR-002': [
    { id: 'N11', message: 'Your document (Bank Passbook) is pending verification.', time: '1 day ago', read: false },
    { id: 'N12', message: 'Claim CLM-2024-BR-001 settled — ₹45,000 credited.', time: '2 months ago', read: true },
  ],
  'FMR-003': [
    { id: 'N21', message: 'Your land ownership proof needs re-upload.', time: '5 hours ago', read: false },
    { id: 'N22', message: 'Insurance application submitted successfully.', time: '8 months ago', read: true },
  ],
};

// ── Extended Profile Data ───────────────────────────────────
export const farmerProfiles = {
  'FMR-001': {
    bankName: 'State Bank of India',
    accountNumber: '****1234',
    ifsc: 'SBIN0001234',
    aadhaar: 'XXXX XXXX 4567',
    aadhaarStatus: 'Verified',
  },
  'FMR-002': {
    bankName: 'Punjab National Bank',
    accountNumber: '****5678',
    ifsc: 'PUNB0005678',
    aadhaar: 'XXXX XXXX 8901',
    aadhaarStatus: 'Verified',
  },
  'FMR-003': {
    bankName: 'Bank of Baroda',
    accountNumber: '****9012',
    ifsc: 'BARB0009012',
    aadhaar: 'XXXX XXXX 2345',
    aadhaarStatus: 'Pending',
  },
};

// ── Recent Activity (for dashboard) ─────────────────────────
export const farmerActivity = {
  'FMR-001': [
    { id: 'A01', description: 'Uploaded grain fill stage photo', time: '2 hours ago', type: 'upload' },
    { id: 'A02', description: 'Insurance policy activated', time: '3 days ago', type: 'insurance' },
    { id: 'A03', description: 'Field agent completed flowering verification', time: '1 week ago', type: 'verification' },
    { id: 'A04', description: 'Applied urea fertilizer (vegetative stage)', time: '2 weeks ago', type: 'crop' },
  ],
  'FMR-002': [
    { id: 'A11', description: 'Uploaded vegetative stage photo', time: '1 day ago', type: 'upload' },
    { id: 'A12', description: 'Claim settled — ₹45,000 credited', time: '2 months ago', type: 'insurance' },
    { id: 'A13', description: 'Applied pesticide for stem borer', time: '3 months ago', type: 'crop' },
  ],
  'FMR-003': [
    { id: 'A21', description: 'Insurance application submitted', time: '8 months ago', type: 'insurance' },
    { id: 'A22', description: 'Uploaded germination photo', time: '6 months ago', type: 'upload' },
  ],
};

/**
 * Helper: Get the farmer ID for the current logged-in user.
 * Falls back to FMR-001 if username not found.
 */
export function getFarmerIdForUser(username) {
  return userFarmerMap[username] || 'FMR-001';
}
