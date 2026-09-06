// ============================================================
// DHAAN — Government Portal Mock Data
// State-level oversight, compliance, grievances, budget data.
// ============================================================

// ── State-Level Stats ───────────────────────────────────────
export const govStats = {
  totalFarmers: '12,45,678',
  activePolicies: '8,92,341',
  claimsProcessed: '1,23,456',
  subsidyDisbursed: '₹3,247 Cr',
  complianceRate: 87,
};

// ── District Performance ────────────────────────────────────
export const districtData = [
  { district: 'Varanasi', state: 'UP', enrolled: 45230, policies: 38100, compliance: 92, claimsSettled: 1240, pendingClaims: 180 },
  { district: 'Patna', state: 'Bihar', enrolled: 62100, policies: 51800, compliance: 85, claimsSettled: 2100, pendingClaims: 420 },
  { district: 'Lucknow', state: 'UP', enrolled: 38900, policies: 32400, compliance: 88, claimsSettled: 890, pendingClaims: 150 },
  { district: 'Jaipur', state: 'Rajasthan', enrolled: 51200, policies: 42600, compliance: 79, claimsSettled: 1560, pendingClaims: 380 },
  { district: 'Bhopal', state: 'MP', enrolled: 44800, policies: 39200, compliance: 91, claimsSettled: 1020, pendingClaims: 95 },
  { district: 'Ahmedabad', state: 'Gujarat', enrolled: 57600, policies: 48900, compliance: 82, claimsSettled: 1780, pendingClaims: 310 },
  { district: 'Thanjavur', state: 'Tamil Nadu', enrolled: 33400, policies: 29800, compliance: 94, claimsSettled: 670, pendingClaims: 45 },
  { district: 'Udaipur', state: 'Rajasthan', enrolled: 28100, policies: 22500, compliance: 76, claimsSettled: 920, pendingClaims: 280 },
];

// ── Fraud Alerts ────────────────────────────────────────────
export const fraudAlerts = [
  {
    id: 'FA-001',
    type: 'Crop Mismatch Cluster',
    severity: 'High',
    description: '14 farmers in Ramgarh block, Patna have identical crop mismatch patterns — Rice declared, Maize insured. Possible coordinated misrepresentation.',
    district: 'Patna',
    date: '2026-09-01',
    farmersAffected: 14,
  },
  {
    id: 'FA-002',
    type: 'Duplicate Land IDs',
    severity: 'High',
    description: '3 insurance claims filed against the same land parcel KH-4412 by different farmer IDs. Possible land record fraud.',
    district: 'Jaipur',
    date: '2026-08-28',
    farmersAffected: 3,
  },
  {
    id: 'FA-003',
    type: 'Abnormal Claim Timing',
    severity: 'Medium',
    description: '23 claims filed within 48 hours of a minor weather event in Ahmedabad. Damage assessment pending — claims may be premature.',
    district: 'Ahmedabad',
    date: '2026-08-25',
    farmersAffected: 23,
  },
  {
    id: 'FA-004',
    type: 'Photo Manipulation',
    severity: 'Medium',
    description: 'AI detected similar crop damage photos reused across 5 different farmer claims in Bhopal. Metadata timestamps match.',
    district: 'Bhopal',
    date: '2026-08-20',
    farmersAffected: 5,
  },
];

// ── Policy Oversight ────────────────────────────────────────
export const policyMetrics = {
  penetrationRate: '71.6%',
  avgSettlementDays: 34,
  rejectionRate: '8.2%',
  enrollmentTrend: [
    { year: '2022-23', count: 680000 },
    { year: '2023-24', count: 785000 },
    { year: '2024-25', count: 892341 },
    { year: '2025-26', count: 1024000 },
  ],
  insurerPerformance: [
    { name: 'Agriculture Insurance Co.', policies: 345000, settlementDays: 28, rejectionRate: 6.1 },
    { name: 'Bajaj Allianz', policies: 212000, settlementDays: 32, rejectionRate: 7.8 },
    { name: 'HDFC ERGO', policies: 178000, settlementDays: 38, rejectionRate: 9.2 },
    { name: 'ICICI Lombard', policies: 157341, settlementDays: 41, rejectionRate: 11.5 },
  ],
};

// ── Grievances ──────────────────────────────────────────────
export const grievanceStats = {
  total: 3420,
  resolved: 2890,
  pending: 385,
  escalated: 145,
  avgResolutionDays: 12,
};

export const grievanceList = [
  { id: 'GRV-001', farmer: 'Ramesh Kumar', district: 'Varanasi', issue: 'Claim rejected despite valid documentation', status: 'Pending', date: '2026-09-03', priority: 'High' },
  { id: 'GRV-002', farmer: 'Sunita Devi', district: 'Patna', issue: 'Crop mismatch flag raised incorrectly', status: 'Resolved', date: '2026-08-28', priority: 'Medium' },
  { id: 'GRV-003', farmer: 'Arjun Singh', district: 'Lucknow', issue: 'Premium deducted but policy not activated', status: 'Escalated', date: '2026-08-25', priority: 'High' },
  { id: 'GRV-004', farmer: 'Priya Sharma', district: 'Jaipur', issue: 'Field agent never visited for verification', status: 'Pending', date: '2026-08-22', priority: 'Medium' },
  { id: 'GRV-005', farmer: 'Vikram Patel', district: 'Ahmedabad', issue: 'Subsidy amount credited is less than expected', status: 'Resolved', date: '2026-08-18', priority: 'Low' },
  { id: 'GRV-006', farmer: 'Kavita Yadav', district: 'Bhopal', issue: 'Insurance coverage does not match applied area', status: 'Pending', date: '2026-08-15', priority: 'Medium' },
  { id: 'GRV-007', farmer: 'Deepak Tiwari', district: 'Lucknow', issue: 'Delayed claim settlement beyond 45 days', status: 'Escalated', date: '2026-08-10', priority: 'High' },
];

// ── Crop Intelligence ───────────────────────────────────────
export const cropHealthByDistrict = [
  { district: 'Varanasi', crop: 'Wheat', health: 88, status: 'good' },
  { district: 'Patna', crop: 'Rice', health: 65, status: 'fair' },
  { district: 'Lucknow', crop: 'Sugarcane', health: 42, status: 'atRisk' },
  { district: 'Jaipur', crop: 'Mustard', health: 78, status: 'good' },
  { district: 'Bhopal', crop: 'Soybean', health: 55, status: 'fair' },
  { district: 'Ahmedabad', crop: 'Cotton', health: 72, status: 'good' },
  { district: 'Thanjavur', crop: 'Rice', health: 35, status: 'atRisk' },
  { district: 'Udaipur', crop: 'Wheat', health: 81, status: 'good' },
];

export const weatherAlerts = [
  { id: 'WA-01', type: 'Heavy Rain', region: 'Eastern UP, Bihar', severity: 'High', date: '2026-09-05', advisory: 'Flood risk for paddy fields. Alert issued for Varanasi, Patna districts.' },
  { id: 'WA-02', type: 'Dry Spell', region: 'Rajasthan', severity: 'Medium', date: '2026-09-02', advisory: 'Extended dry spell in Jaipur, Udaipur. Irrigation advisory for mustard crops.' },
  { id: 'WA-03', type: 'Pest Outbreak', region: 'Madhya Pradesh', severity: 'Medium', date: '2026-08-28', advisory: 'Stem borer outbreak reported in Bhopal soybean fields. Spray advisory issued.' },
];

export const procurementData = [
  { crop: 'Wheat', msp: '₹2,275/qtl', mandiAvailable: true, readiness: 92 },
  { crop: 'Rice', msp: '₹2,203/qtl', mandiAvailable: true, readiness: 88 },
  { crop: 'Maize', msp: '₹2,090/qtl', mandiAvailable: true, readiness: 75 },
  { crop: 'Cotton', msp: '₹7,020/qtl', mandiAvailable: false, readiness: 60 },
  { crop: 'Sugarcane', msp: '₹315/qtl', mandiAvailable: true, readiness: 85 },
];

// ── Budget Tracking ─────────────────────────────────────────
export const budgetData = {
  totalAllocation: '₹15,500 Cr',
  disbursed: '₹8,420 Cr',
  disbursedPercent: 54,
  premiumCollected: '₹4,230 Cr',
  claimsPaid: '₹6,180 Cr',
  stateAllocations: [
    { state: 'Uttar Pradesh', allocated: 3200, disbursed: 1840, percent: 57 },
    { state: 'Bihar', allocated: 2100, disbursed: 1260, percent: 60 },
    { state: 'Rajasthan', allocated: 2400, disbursed: 1080, percent: 45 },
    { state: 'Madhya Pradesh', allocated: 1800, disbursed: 1080, percent: 60 },
    { state: 'Gujarat', allocated: 1600, disbursed: 960, percent: 60 },
    { state: 'Tamil Nadu', allocated: 1400, disbursed: 840, percent: 60 },
    { state: 'Maharashtra', allocated: 3000, disbursed: 1360, percent: 45 },
  ],
  yearComparison: [
    { year: '2023-24', allocated: 12500, disbursed: 9800, claims: 5200 },
    { year: '2024-25', allocated: 14000, disbursed: 10500, claims: 5800 },
    { year: '2025-26', allocated: 15500, disbursed: 8420, claims: 6180 },
  ],
};
