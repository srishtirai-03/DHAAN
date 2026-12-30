import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'dhaan-db.json');

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  if (!stored || !stored.includes(':')) return false;
  const [salt, keyHex] = stored.split(':');
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derived = crypto.scryptSync(String(password), salt, 64);
  if (keyBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(keyBuf, derived);
}

export function createId(prefix) {
  return `${prefix}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
}

function nowIso() {
  return new Date().toISOString();
}

export const INSURANCE_SCHEMES_SEED = [
  {
    id: 'SCH-PMFBY',
    code: 'PMFBY',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    scope: 'Central',
    applicableStates: ['All Participating States (MP, MH, RJ, UP, HR, KA, OR, CG, TN, AS, JH, HP, UK, WB, BR, etc.)'],
    eligibleCategories: ['Owner Farmer', 'Renter Farmer', 'Sharecropper'],
    eligibleCrops: ['Paddy', 'Wheat', 'Soybean', 'Cotton', 'Maize', 'Mustard', 'Gram', 'Groundnut', 'Tur', 'Pulses', 'Oilseeds'],
    premiumDetails: 'Uniform cap: Max 2.0% Kharif, 1.5% Rabi, 5.0% Annual Commercial/Horticultural crops (or actuarial rate, whichever is lower).',
    coverage: 'Prevented sowing, standing crop yield losses, localized calamities (hailstorm, landslide, inundation, cloudburst, natural fire), and post-harvest losses (14 days).',
    deadlines: 'Seasonal cut-offs notified by State Agriculture Departments (typically ~31 July Kharif, ~31 December Rabi). Verify live dates on pmfby.gov.in.',
    claimProcedure: 'Yield-based claims via CCE / YES-Tech; localized & post-harvest claims reported within 72 hours via App, portal, or Helpline 14447.',
    requiredDocuments: ['Aadhaar e-KYC', 'Bank Passbook', 'Land Record (RoR/Khatauni/Khasra) or Tenancy Agreement', 'Sowing Certificate'],
    officialUrl: 'https://pmfby.gov.in/',
    validity: 'Active (Revamped Guidelines)',
    verified: true,
  },
  {
    id: 'SCH-RWBCIS',
    code: 'RWBCIS',
    name: 'Restructured Weather Based Crop Insurance Scheme (RWBCIS)',
    scope: 'Central',
    applicableStates: ['Himachal Pradesh', 'Uttarakhand', 'Kerala', 'Rajasthan', 'Maharashtra', 'Andhra Pradesh', 'Assam', 'Chhattisgarh', 'Uttar Pradesh'],
    eligibleCategories: ['Owner Farmer', 'Renter Farmer', 'Sharecropper'],
    eligibleCrops: ['Apple', 'Mango', 'Citrus', 'Banana', 'Grapes', 'Spices', 'Chilli', 'Paddy', 'Wheat', 'Soybean'],
    premiumDetails: 'Farmer share aligned with uniform caps: 2.0% Kharif, 1.5% Rabi, 5.0% Commercial/Horticultural (balance subsidized by Central & State Governments).',
    coverage: 'Adverse weather events using parametric triggers (rainfall deficit/excess, temperature spikes, humidity, hailstorm, wind velocity) backed by WINDS stations.',
    deadlines: 'Notified per state and crop season prior to risk period commencement.',
    claimProcedure: 'Automatic trigger assessment based on accredited weather station readings (no manual crop-cutting needed for parametric triggers).',
    requiredDocuments: ['Aadhaar e-KYC', 'Bank Account Details', 'Land / Lease Record', 'Sowing Declaration'],
    officialUrl: 'https://pmfby.gov.in/winds/',
    validity: 'Active',
    verified: true,
  },
  {
    id: 'SCH-BSB-WB',
    code: 'BSB',
    name: 'Bangla Shasya Bima (BSB) – West Bengal',
    scope: 'State',
    applicableStates: ['West Bengal'],
    eligibleCategories: ['Owner Farmer', 'Renter Farmer', 'Sharecropper'],
    eligibleCrops: ['Aman Paddy', 'Boro Paddy', 'Potato', 'Mustard', 'Wheat', 'Jute', 'Maize'],
    premiumDetails: 'State-supported scheme historically funded fully by Government of West Bengal for notified foodgrain crops; verify current transition alongside PMFBY Kharif 2026.',
    coverage: 'Standing crop loss, prevented sowing, localized calamity, and post-harvest risks as notified by West Bengal Agriculture Department.',
    deadlines: 'Notified separately for Kharif and Rabi seasons by Government of West Bengal.',
    claimProcedure: 'Apply via Krishak Bandhu / BSB camps or authorized insurance facilitation desks; verify current PMFBY integration status for 2026.',
    requiredDocuments: ['Voter/Aadhaar ID', 'Krishak Bandhu ID (if available)', 'Khatian/Land Record', 'Bank Passbook'],
    officialUrl: 'https://pmfby.gov.in/adminStatistics/stateWiseReport',
    validity: 'Transition / Verify alongside PMFBY (WB rejoined Kharif 2026)',
    verified: true,
  },
  {
    id: 'SCH-GJ-MKSY',
    code: 'MKSY-GJ',
    name: 'Mukhyamantri Kisan Sahay Yojana – Gujarat',
    scope: 'State',
    applicableStates: ['Gujarat'],
    eligibleCategories: ['Owner Farmer'],
    eligibleCrops: ['Groundnut', 'Cotton', 'Paddy', 'Bajra', 'Maize', 'Castor', 'Sesame'],
    premiumDetails: 'Zero farmer premium under state disaster relief framework when invoked for drought, excess rain, or unseasonal rainfall.',
    coverage: 'Relief compensation for notified Kharif crop losses triggered by drought, heavy rain, or unseasonal rainfall thresholds.',
    deadlines: 'Invoked dynamically during notified calamity events by Government of Gujarat.',
    claimProcedure: 'Online application via iKhedut / e-Gram portal after official state notification.',
    requiredDocuments: ['8-A & 7/12 Land Extract', 'Aadhaar Card', 'Bank Passbook', 'Talati Sowing Certificate'],
    officialUrl: 'https://ikhedut.gujarat.gov.in/',
    validity: 'State Relief Framework (Verify Current Season)',
    verified: true,
  },
  {
    id: 'SCH-BR-BRFSY',
    code: 'BRFSY',
    name: 'Bihar Rajya Fasal Sahayata Yojana (BRFSY) – Bihar',
    scope: 'State',
    applicableStates: ['Bihar'],
    eligibleCategories: ['Owner Farmer', 'Renter Farmer'],
    eligibleCrops: ['Paddy', 'Maize', 'Wheat', 'Mustard', 'Gram', 'Potato', 'Soybean'],
    premiumDetails: 'No farmer premium charged under the state crop assistance scheme (Bihar also announced return to PMFBY starting Rabi 2026–27).',
    coverage: 'Threshold-based direct financial assistance when actual yield falls below threshold yield by 20% or more.',
    deadlines: 'Seasonal notification published by Cooperative Department, Government of Bihar.',
    claimProcedure: 'Register through Bihar DBT Agriculture & Cooperative portal; verify PMFBY transition for Rabi 2026–27.',
    requiredDocuments: ['DBT Farmer Registration ID', 'Aadhaar Card', 'Land Possession Certificate (LPC) or Self-Declaration', 'Bank Passbook'],
    officialUrl: 'https://pmfby.gov.in/adminStatistics/stateWiseReport',
    validity: 'Transition / Verify PMFBY Rabi 2026–27 Notification',
    verified: true,
  },
];

function createInitialSeed() {
  const ts = nowIso();
  return {
    meta: {
      seededAt: ts,
      version: 1,
      notice: 'Development seed records for DHAAN platform workflow verification. Clearly separated from verified PIB national statistics.',
    },
    users: [
      {
        id: 'USR-OWNER-1',
        name: 'Rajesh Sharma',
        email: 'owner@dhaan.dev',
        username: 'rajesh.farmer',
        passwordHash: hashPassword('Dhaan@2026'),
        role: 'owner_farmer',
        portal: 'user',
        phone: '+91 98260 00101',
        state: 'Madhya Pradesh',
        district: 'Indore',
        block: 'Sanwer',
        village: 'Kshipra',
        verified: true,
        status: 'Active',
        assignedFarmIds: [],
        createdAt: '2026-06-15T08:30:00Z',
      },
      {
        id: 'USR-RENTER-1',
        name: 'Meena Patel',
        email: 'renter@dhaan.dev',
        username: 'meena.tenant',
        passwordHash: hashPassword('Dhaan@2026'),
        role: 'renter_farmer',
        portal: 'user',
        phone: '+91 98260 00202',
        state: 'Maharashtra',
        district: 'Nashik',
        block: 'Niphad',
        village: 'Pimpalgaon',
        verified: true,
        status: 'Active',
        assignedFarmIds: [],
        createdAt: '2026-07-02T09:10:00Z',
      },
      {
        id: 'USR-ASSIST-1',
        name: 'Vikram Verma',
        email: 'assistant@dhaan.dev',
        username: 'vikram.assist',
        passwordHash: hashPassword('Dhaan@2026'),
        role: 'farm_assistant',
        portal: 'user',
        phone: '+91 98260 00303',
        state: 'Madhya Pradesh',
        district: 'Indore',
        block: 'Sanwer',
        village: 'Kshipra',
        verified: true,
        status: 'Active',
        assignedFarmIds: ['FRM-MP-101', 'FRM-MP-102'],
        createdAt: '2026-07-10T10:00:00Z',
      },
      {
        id: 'USR-ADMIN-1',
        name: 'Anita Deshmukh',
        email: 'admin@dhaan.dev',
        username: 'anita.admin',
        passwordHash: hashPassword('Admin@2026'),
        role: 'admin',
        portal: 'admin',
        phone: '+91 11 2338 0010',
        state: 'Madhya Pradesh',
        district: 'Bhopal',
        department: 'DHAAN Verification & Operations Desk',
        verified: true,
        status: 'Active',
        assignedFarmIds: [],
        createdAt: '2026-05-01T09:00:00Z',
      },
      {
        id: 'USR-GOV-1',
        name: 'Dr. Arvind Kulkarni',
        email: 'gov@dhaan.gov.dev',
        username: 'gov.officer',
        passwordHash: hashPassword('Gov@2026'),
        role: 'gov_officer',
        portal: 'gov',
        phone: '+91 11 2338 0099',
        state: 'All India',
        district: 'New Delhi',
        department: 'State Crop Insurance Oversight Directorate (DHAAN GOV)',
        verified: true,
        status: 'Active',
        assignedFarmIds: [],
        createdAt: '2026-05-01T09:00:00Z',
      },
    ],
    farmerProfiles: [
      {
        userId: 'USR-OWNER-1',
        farmerId: 'DHN-F-10041',
        category: 'Small & Marginal (Owner)',
        aadhaarMasked: 'XXXX-XXXX-4821',
        bankName: 'State Bank of India (Masked)',
        accountMasked: 'XXXXXX3910',
        ifsc: 'SBIN0000388',
        kycStatus: 'Verified',
        address: 'Ward 4, Kshipra, Sanwer, Indore, MP',
      },
      {
        userId: 'USR-RENTER-1',
        farmerId: 'DHN-F-10088',
        category: 'Tenant / Sharecropper',
        aadhaarMasked: 'XXXX-XXXX-7194',
        bankName: 'Bank of Maharashtra (Masked)',
        accountMasked: 'XXXXXX6104',
        ifsc: 'MAHB0000412',
        kycStatus: 'Verified',
        address: 'Pimpalgaon Baswant, Niphad, Nashik, MH',
      },
    ],
    farms: [
      {
        id: 'FRM-MP-101',
        ownerUserId: 'USR-OWNER-1',
        parcelId: 'KH-MP-IND-402/1',
        name: 'Kshipra North Field',
        ownershipType: 'Owned',
        state: 'Madhya Pradesh',
        district: 'Indore',
        block: 'Sanwer',
        village: 'Kshipra',
        areaHa: 2.4,
        lat: 22.86,
        lng: 75.94,
        crop: 'Wheat',
        season: 'Rabi',
        sowingDate: '2026-11-12',
        growthStage: 'Vegetative / Tillering',
        healthStatus: 'Good',
        documents: [{ name: 'Khasra_KH402_1.pdf', status: 'Verified', uploadedAt: '2026-11-14T08:00:00Z' }],
        history: [{ season: 'Kharif 2026', crop: 'Soybean', areaHa: 2.4, harvestedYieldTph: 1.9 }],
        verificationStatus: 'Verified',
        createdAt: '2026-11-14T08:00:00Z',
      },
      {
        id: 'FRM-MP-102',
        ownerUserId: 'USR-OWNER-1',
        parcelId: 'KH-MP-IND-409/2',
        name: 'Sanwer Canal Plot',
        ownershipType: 'Owned',
        state: 'Madhya Pradesh',
        district: 'Indore',
        block: 'Sanwer',
        village: 'Kshipra',
        areaHa: 1.6,
        lat: 22.97,
        lng: 75.83,
        crop: 'Gram',
        season: 'Rabi',
        sowingDate: '2026-11-20',
        growthStage: 'Early Vegetative',
        healthStatus: 'Watch',
        documents: [{ name: 'Khatauni_KH409.pdf', status: 'Pending Review', uploadedAt: '2026-11-25T10:00:00Z' }],
        history: [{ season: 'Kharif 2026', crop: 'Maize', areaHa: 1.6, harvestedYieldTph: 3.1 }],
        verificationStatus: 'Discrepancy Flagged',
        createdAt: '2026-11-25T10:00:00Z',
      },
      {
        id: 'FRM-MH-201',
        ownerUserId: 'USR-RENTER-1',
        parcelId: 'MH-NSK-NIP-88/A',
        name: 'Godavari Leased Parcel',
        ownershipType: 'Rented',
        state: 'Maharashtra',
        district: 'Nashik',
        block: 'Niphad',
        village: 'Pimpalgaon',
        areaHa: 1.2,
        lat: 20.18,
        lng: 73.98,
        crop: 'Onion',
        season: 'Rabi',
        sowingDate: '2026-11-05',
        growthStage: 'Bulb Formation',
        healthStatus: 'Good',
        documents: [
          { name: 'Tenancy_Agreement_2026.pdf', status: 'Verified', uploadedAt: '2026-11-08T11:30:00Z' },
        ],
        history: [{ season: 'Kharif 2026', crop: 'Soybean', areaHa: 1.2, harvestedYieldTph: 1.7 }],
        verificationStatus: 'Under Review',
        createdAt: '2026-11-08T11:30:00Z',
      },
    ],
    cropImages: [],
    aiAnalyses: [
      {
        id: 'AI-1001',
        farmId: 'FRM-MP-101',
        userId: 'USR-OWNER-1',
        type: 'crop_identification',
        declaredCrop: 'Wheat',
        predictedCrop: 'Pending Vision API',
        confidence: null,
        notes: 'Initial record created. Upload a photograph with GEMINI_API_KEY configured on server for live vision analysis.',
        status: 'Recorded',
        createdAt: '2026-12-10T09:15:00Z',
      },
    ],
    growthPredictions: [
      {
        id: 'GRW-1001',
        farmId: 'FRM-MP-101',
        crop: 'Wheat',
        currentStage: 'Vegetative / Tillering',
        estimatedAgeDays: 45,
        estimatedDaysToMaturity: 75,
        basis: 'Calculated from sowing date (2026-11-12) using standard Rabi crop duration norms.',
        recommendations: [
          'Monitor soil moisture during crown root initiation and tillering.',
          'Check for early rust or aphid symptoms on lower leaves.',
        ],
        updatedAt: ts,
      },
    ],
    yieldPredictions: [
      {
        id: 'YLD-1001',
        farmId: 'FRM-MP-101',
        crop: 'Wheat',
        areaHa: 2.4,
        predictedYieldTph: 3.45,
        totalProductionTons: 8.28,
        uncertaintyRange: '3.0 – 3.9 t/ha',
        factors: ['Sowing timeliness (Rabi window)', 'Agronomic baseline for MP wheat', 'Live weather check pending'],
        note: 'Model-based estimate — distinct from actual harvested yield.',
        updatedAt: ts,
      },
    ],
    diseaseRecords: [],
    satelliteObservations: [
      {
        id: 'SAT-1001',
        farmId: 'FRM-MP-101',
        source: 'Sentinel-2 / Bhuvan Integration Ready',
        status: 'Integration Required',
        ndvi: null,
        imageryDate: null,
        limitations: 'Configure SENTINEL_HUB_CLIENT_ID / API credentials on the server to ingest live Sentinel-2 NDVI rasters. No synthetic NDVI values are fabricated.',
      },
    ],
    weatherRecords: [],
    verificationReports: [
      {
        id: 'VER-1001',
        farmId: 'FRM-MP-101',
        declaredCrop: 'Wheat',
        declaredAreaHa: 2.4,
        aiStatus: 'Awaiting live vision scan',
        satelliteStatus: 'Integration required (Sentinel-2)',
        discrepancyCount: 0,
        confidenceLabel: 'Document Verified',
        status: 'Verified',
        reviewedBy: 'Anita Deshmukh',
        updatedAt: '2026-12-01T14:20:00Z',
      },
      {
        id: 'VER-1002',
        farmId: 'FRM-MP-102',
        declaredCrop: 'Gram',
        declaredAreaHa: 1.6,
        aiStatus: 'Pending secondary photo check',
        satelliteStatus: 'Integration required (Sentinel-2)',
        discrepancyCount: 1,
        discrepancies: ['Land document area mismatch flagged for manual review (Pending Review).'],
        confidenceLabel: 'Needs Agent Review',
        status: 'Pending Verification',
        reviewedBy: null,
        updatedAt: '2026-12-05T11:00:00Z',
      },
    ],
    insuranceSchemes: INSURANCE_SCHEMES_SEED,
    insuranceApplications: [
      {
        id: 'APP-2026-101',
        farmId: 'FRM-MP-101',
        userId: 'USR-OWNER-1',
        schemeCode: 'PMFBY',
        schemeName: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
        state: 'Madhya Pradesh',
        district: 'Indore',
        crop: 'Wheat',
        season: 'Rabi 2026-27',
        areaHa: 2.4,
        sumInsured: 132000,
        farmerPremiumCap: 1980,
        status: 'Approved',
        documents: ['Khasra_KH402_1.pdf', 'SBI_Passbook.pdf'],
        remarks: 'Approved under standard Rabi 1.5% farmer share cap.',
        createdAt: '2026-11-16T09:00:00Z',
        updatedAt: '2026-11-28T15:30:00Z',
      },
      {
        id: 'APP-2026-102',
        farmId: 'FRM-MH-201',
        userId: 'USR-RENTER-1',
        schemeCode: 'RWBCIS',
        schemeName: 'Restructured Weather Based Crop Insurance Scheme (RWBCIS)',
        state: 'Maharashtra',
        district: 'Nashik',
        crop: 'Onion',
        season: 'Rabi 2026-27',
        areaHa: 1.2,
        sumInsured: 110400,
        farmerPremiumCap: 5520,
        status: 'Under Review',
        documents: ['Tenancy_Agreement_2026.pdf'],
        remarks: 'Awaiting district tenancy record verification.',
        createdAt: '2026-11-18T12:00:00Z',
        updatedAt: '2026-11-22T10:15:00Z',
      },
    ],
    insurancePolicies: [
      {
        id: 'POL-PMFBY-2026-101',
        applicationId: 'APP-2026-101',
        userId: 'USR-OWNER-1',
        farmId: 'FRM-MP-101',
        schemeCode: 'PMFBY',
        crop: 'Wheat',
        season: 'Rabi 2026-27',
        sumInsured: 132000,
        premiumPaid: 1980,
        status: 'Active',
        issuedAt: '2026-11-28T15:30:00Z',
      },
    ],
    claims: [
      {
        id: 'CLM-2026-001',
        policyId: 'POL-PMFBY-2026-101',
        farmId: 'FRM-MP-101',
        userId: 'USR-OWNER-1',
        crop: 'Wheat',
        cause: 'Localized Hailstorm',
        lossDate: '2026-12-18',
        description: 'Moderate lodging reported along north ridge after unseasonal hail shower.',
        documents: ['Field_Photo_Log.pdf'],
        status: 'Under Review',
        decisionNotes: 'Assigned for verification review.',
        createdAt: '2026-12-19T08:40:00Z',
        updatedAt: '2026-12-20T11:20:00Z',
      },
    ],
    grievances: [
      {
        id: 'GRV-2026-001',
        userId: 'USR-RENTER-1',
        state: 'Maharashtra',
        district: 'Nashik',
        category: 'Document Verification Delay',
        subject: 'Tenancy agreement review timeline',
        description: 'Requesting update on lease document check for APP-2026-102.',
        status: 'Open',
        assignedAgentId: 'AGT-01',
        response: '',
        createdAt: '2026-12-12T10:00:00Z',
        updatedAt: '2026-12-12T10:00:00Z',
      },
    ],
    verificationAgents: [
      { id: 'AGT-01', name: 'Suresh Nair', region: 'Maharashtra / MP West', activeCases: 2, status: 'Available' },
      { id: 'AGT-02', name: 'Kavita Joshi', region: 'Madhya Pradesh Central', activeCases: 1, status: 'Available' },
    ],
    discrepancyTickets: [
      {
        id: 'DSC-2026-001',
        farmId: 'FRM-MP-102',
        userId: 'USR-OWNER-1',
        type: 'Land Document Mismatch',
        severity: 'Medium',
        summary: 'Khatauni document still pending manual area reconciliation for Sanwer Canal Plot.',
        status: 'Open',
        assignedAgentId: 'AGT-02',
        resolutionNotes: '',
        createdAt: '2026-12-05T11:00:00Z',
        updatedAt: '2026-12-05T11:00:00Z',
      },
    ],
    fraudAlerts: [
      {
        id: 'FRD-2026-001',
        state: 'Madhya Pradesh',
        district: 'Indore',
        farmId: 'FRM-MP-102',
        ticketId: 'DSC-2026-001',
        alertType: 'Land Area Reconciliation Lead',
        severity: 'Medium',
        summary: 'Automated check flagged pending tenancy/land area mismatch as an investigation lead (not confirmed fraud).',
        status: 'Under Investigation',
        decisionNotes: '',
        createdAt: '2026-12-06T09:00:00Z',
        updatedAt: '2026-12-06T09:00:00Z',
      },
    ],
    notifications: [
      {
        id: 'NTF-1',
        userId: 'USR-OWNER-1',
        title: 'Policy Approved (APP-2026-101)',
        message: 'Your PMFBY Rabi 2026–27 application for Kshipra North Field (Wheat) has been approved.',
        read: false,
        createdAt: '2026-11-28T15:31:00Z',
      },
      {
        id: 'NTF-2',
        userId: 'USR-OWNER-1',
        title: 'Action Required: Land Verification',
        message: 'Discrepancy ticket DSC-2026-001 opened for Sanwer Canal Plot. Please confirm Khasra details.',
        read: false,
        createdAt: '2026-12-05T11:02:00Z',
      },
      {
        id: 'NTF-3',
        userId: 'USR-ADMIN-1',
        title: 'New Discrepancy Ticket (DSC-2026-001)',
        message: 'Manual review required for FRM-MP-102 (Sanwer Canal Plot).',
        read: false,
        createdAt: '2026-12-05T11:02:00Z',
      },
    ],
    auditLogs: [
      {
        id: 'AUD-1',
        actorId: 'USR-ADMIN-1',
        actorName: 'Anita Deshmukh',
        action: 'APPROVED_APPLICATION',
        target: 'APP-2026-101',
        details: 'Issued policy POL-PMFBY-2026-101 after verifying land record.',
        createdAt: '2026-11-28T15:30:00Z',
      },
    ],
    budgetRecords: [
      {
        id: 'BDG-2026-27',
        fiscalYear: '2026-27',
        scheme: 'PMFBY (Central Allocation)',
        state: 'All India',
        allocatedCr: 12200,
        subsidyReleasedCr: null,
        pendingCr: null,
        source: 'Union Budget / Press Information Bureau (PIB) — Verified Allocation',
        verified: true,
      },
    ],
    resetTokens: {},
  };
}

let cachedDb = null;

export function getDb() {
  if (cachedDb) return cachedDb;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(DB_PATH)) {
    try {
      cachedDb = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
      return cachedDb;
    } catch {
      // fall through to re-seed if corrupted
    }
  }
  cachedDb = createInitialSeed();
  saveDb();
  return cachedDb;
}

export function saveDb() {
  if (!cachedDb) return;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(cachedDb, null, 2), 'utf8');
  fs.renameSync(tmpPath, DB_PATH);
}

export function addNotification(userId, title, message) {
  const db = getDb();
  db.notifications.unshift({
    id: createId('NTF'),
    userId,
    title,
    message,
    read: false,
    createdAt: nowIso(),
  });
}

export function addAuditLog(actor, action, target, details) {
  const db = getDb();
  db.auditLogs.unshift({
    id: createId('AUD'),
    actorId: actor?.id || 'SYSTEM',
    actorName: actor?.name || 'System Engine',
    action,
    target,
    details,
    createdAt: nowIso(),
  });
}

export function sanitizeUser(u) {
  if (!u) return null;
  const { passwordHash, ...safe } = u;
  return safe;
}
