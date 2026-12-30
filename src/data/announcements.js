import { OFFICIAL_LINKS } from './officialLinks';

export const DOCUMENT_CATEGORIES = [
  'All',
  'Guidelines',
  'RWBCIS',
  'Manual',
  'Report',
  'Compliance',
];

/**
 * Every document below links to a verified official PMFBY URL/PDF
 * hosted on pmfby.gov.in or pmfby.amnex.co.in (verified HTTP 200).
 */
export const OFFICIAL_DOCUMENTS = [
  {
    id: 'rwbcis-revised-guidelines',
    title: 'RWBCIS Revised Operational Guidelines (Official PDF)',
    category: 'RWBCIS',
    fileType: 'PDF',
    source: 'pmfby.gov.in',
    url: OFFICIAL_LINKS.rwbcisGuidelinesPdf,
    pageUrl: OFFICIAL_LINKS.guidelines,
    summary:
      'Official 19-page revised guidelines for Restructured Weather Based Crop Insurance Scheme covering weather perils, RUA/RWS/BWS rules, add-on covers, dispute timelines, claim formula, and Annexure-1 term-sheet illustrations.',
    highlights: [
      'Uses certified AWS/ARG weather data as proxy for crop yield loss.',
      'Optional add-on cover for hailstorm, cloudburst, and predefined high wind speed.',
      '7-day anomaly flag & 7-day Arbitration Committee dispute timeline (Para 19).',
    ],
  },
  {
    id: 'operational-guidelines',
    title: 'PMFBY Operational Guidelines (Official PDF)',
    category: 'Guidelines',
    fileType: 'PDF',
    source: 'pmfby.amnex.co.in',
    url: OFFICIAL_LINKS.operationalGuidelinesPdf,
    pageUrl: OFFICIAL_LINKS.guidelines,
    summary:
      'Official operational guidelines covering risk stages, unit of insurance, sum insured framework, uniform farmer premium caps, and claim settlement procedures.',
    highlights: [
      'Covers prevented sowing, standing crop, post-harvest losses, and localized calamities.',
      'Uniform farmer premium cap: 2% Kharif, 1.5% Rabi, 5% annual commercial/horticultural crops.',
      'Official procedures for Crop Cutting Experiments (CCEs), YES-Tech, and WINDS.',
    ],
  },
  {
    id: 'gigw-audit-2026-27',
    title: 'GIGW Accessibility & Compliance Audit Certificate (2026–27)',
    category: 'Compliance',
    fileType: 'PDF',
    source: 'pmfby.amnex.co.in',
    url: OFFICIAL_LINKS.pdfGigwAudit,
    summary:
      'Official Guidelines for Indian Government Websites (GIGW) compliance audit certificate for the PMFBY portal.',
    highlights: [
      'Published directly through the official PMFBY portal assets.',
    ],
  },
  {
    id: 'enrolment-report-zip',
    title: 'Official PMFBY Enrolment Report Archive',
    category: 'Report',
    fileType: 'ZIP',
    source: 'pmfby.gov.in',
    url: OFFICIAL_LINKS.enrolmentReportZip,
    pageUrl: OFFICIAL_LINKS.stateWiseReport,
    summary:
      'Downloadable official enrolment report archive published on the National Crop Insurance Portal (pmfby.gov.in).',
    highlights: [
      'Contains official compiled enrolment data files released via pmfby.gov.in.',
    ],
  },
  {
    id: 'parliament-report-zip',
    title: 'Official PMFBY Parliament Report Archive',
    category: 'Report',
    fileType: 'ZIP',
    source: 'pmfby.gov.in',
    url: OFFICIAL_LINKS.parliamentReportZip,
    pageUrl: OFFICIAL_LINKS.stateWiseReport,
    summary:
      'Downloadable archive of official scheme statistics compiled for parliamentary reporting.',
    highlights: [
      'Direct official download served from pmfby.gov.in/reportDownload.',
    ],
  },
  {
    id: 'cce-primary-worker-tutorial',
    title: 'CCE App Tutorial – Primary Worker Manual',
    category: 'Manual',
    fileType: 'PDF',
    source: 'pmfby.amnex.co.in',
    url: OFFICIAL_LINKS.pdfCcePrimaryWorker,
    pageUrl: OFFICIAL_LINKS.tutorials,
    summary:
      'Official step-by-step field manual for conducting and uploading geo-tagged Crop Cutting Experiments using the CCE App.',
    highlights: [
      'Covers field login, plot selection, geo-tagging, and Part I / Part II data entry.',
    ],
  },
  {
    id: 'district-cce-manual',
    title: 'District CCE User Manual',
    category: 'Manual',
    fileType: 'PDF',
    source: 'pmfby.amnex.co.in',
    url: OFFICIAL_LINKS.pdfDistrictCceManual,
    pageUrl: OFFICIAL_LINKS.tutorials,
    summary:
      'Official handbook for district-level officials managing, reviewing, and monitoring Crop Cutting Experiments.',
    highlights: [
      'Covers primary worker mapping, review workflows, and yield monitoring.',
    ],
  },
  {
    id: 'insurance-company-manual',
    title: 'Insurance Company Portal User Manual',
    category: 'Manual',
    fileType: 'PDF',
    source: 'pmfby.amnex.co.in',
    url: OFFICIAL_LINKS.pdfInsuranceCompanyManual,
    pageUrl: OFFICIAL_LINKS.tutorials,
    summary:
      'Official operational guide for empanelled insurance companies using the National Crop Insurance Portal.',
    highlights: [
      'Outlines notification verification, application scrutiny, and claim workflows.',
    ],
  },
  {
    id: 'state-govt-manual',
    title: 'State Government Portal User Manual',
    category: 'Manual',
    fileType: 'PDF',
    source: 'pmfby.amnex.co.in',
    url: OFFICIAL_LINKS.pdfStateGovtManual,
    pageUrl: OFFICIAL_LINKS.tutorials,
    summary:
      'Official user manual for State Agriculture Departments configuring seasonal notifications and scheme monitoring.',
    highlights: [
      'Covers seasonal notification setup, subsidy share management, and reporting.',
    ],
  },
  {
    id: 'commercial-bank-manual',
    title: 'Commercial Bank User Manual',
    category: 'Manual',
    fileType: 'PDF',
    source: 'pmfby.amnex.co.in',
    url: OFFICIAL_LINKS.pdfCommercialBankManual,
    pageUrl: OFFICIAL_LINKS.tutorials,
    summary:
      'Official guide for commercial bank branch users entering crop loan-linked and non-loanee farmer applications.',
    highlights: [
      'Covers farmer enrollment entry, premium remittance, and receipt generation.',
    ],
  },
];

export const BANK_PARTNER_TYPES = [
  {
    category: 'Public Sector Commercial Banks',
    role: 'KCC crop-loan linked and walk-in non-loanee enrollment through rural and semi-urban branches.',
    channels: 'Branch counter & National Crop Insurance Portal (NCIP)',
  },
  {
    category: 'Regional Rural Banks (RRBs)',
    role: 'Primary last-mile financial link in agrarian districts for seasonal crop insurance remittances.',
    channels: 'RRB branch desk & assisted e-KYC',
  },
  {
    category: 'Cooperative Banks & PACS',
    role: 'Village-level cooperative societies facilitating enrollment for marginal and smallholding farmers.',
    channels: 'Primary Agricultural Credit Societies (PACS)',
  },
  {
    category: 'Common Service Centres (CSCs)',
    role: 'Assisted digital enrollment kiosks for non-loanee farmers without existing bank crop loans.',
    channels: 'Digital Seva Kendra & AIDE App agents',
  },
];
