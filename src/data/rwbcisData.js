import { OFFICIAL_LINKS } from './officialLinks';

/**
 * Verified RWBCIS facts sourced directly from:
 * "Operational Guidelines – Restructured Weather Based Crop Insurance Scheme (RWBCIS) (Revised)"
 * Ministry of Agriculture & Farmers Welfare, Government of India
 * https://pmfby.gov.in/pdf/RWBCIS_Revised_Guidelines_1.pdf
 *
 * No fabricated district-level term sheets, trigger thresholds, or claim payouts are stored.
 */

export const RWBCIS_OVERVIEW = {
  fullName: 'Restructured Weather Based Crop Insurance Scheme (RWBCIS)',
  shortName: 'RWBCIS',
  ministry: 'Ministry of Agriculture & Farmers Welfare, Government of India',
  guidelineUrl: OFFICIAL_LINKS.rwbcisGuidelinesPdf,
  guidelineSize: '345 KB',
  keyPrinciple:
    'Uses objective weather parameters (rainfall, temperature, humidity, wind speed) recorded by accredited Automatic Weather Stations (AWS) and Automatic Rain Gauges (ARG) as a "proxy" for crop yields to compensate insured cultivators for deemed crop losses.',
  unitApproach: 'Reference Weather Unit Area (RUA) — Block / Taluka / Revenue Circle',
  primaryStation: 'Reference Weather Station (RWS) — IMD / State / accredited AWS or ARG',
  backupStation: 'Back-up Weather Station (BWS) or nearest IMD station (mandatory per Para 7.1.2)',
  claimFormula: 'Claims per Unit = (Difference between Observed & Notified Index Values) × Notional Payout',
  addOnNote:
    'States may offer optional Add-on / Index-Plus cover for hailstorm, cloudburst, and predefined high wind speed (Para 5.2.1). Unlike weather-index perils, add-on claims are assessed individually and require farmer loss intimation.',
  termSheetNote:
    'Per Para 23.2, seasonal crop-IU term sheets and notional payouts are uploaded to NCIP by the State Nodal Department at notification time and are not publicly disclosed before claim payment to avoid manipulation.',
};

export const RWBCIS_STEPS = [
  {
    step: 'Step 1',
    title: 'Select Notified Crop & Area (RUA)',
    detail:
      'Farmer enrolls for a State-notified crop inside a defined Reference Weather Unit Area (RUA), such as a Block, Taluka, or Revenue Circle.',
  },
  {
    step: 'Step 2',
    title: 'Identify Parameters & Term Sheet',
    detail:
      'The State Government and SLTC define phase-wise weather perils, strike/exit thresholds, Sum Insured allocation, and map each RUA to a primary RWS and backup BWS.',
  },
  {
    step: 'Step 3',
    title: 'Continuous Weather Monitoring',
    detail:
      'Certified AWS/ARG stations record real-time weather data throughout the notified crop insurance period (risk window from sowing to maturity).',
  },
  {
    step: 'Step 4',
    title: 'Compare Recorded Data vs Triggers',
    detail:
      'Actual recorded index values from the RWS (or BWS/IMD if faulty) are compared with the predefined trigger thresholds in the notified term sheet.',
  },
  {
    step: 'Step 5',
    title: 'Calculate Payable Claim',
    detail:
      'If a trigger threshold is breached, claim per unit is computed using the difference between observed and notified index values multiplied by the notional payout (capped at phase limit).',
  },
  {
    step: 'Step 6',
    title: 'Process & Settle Claim',
    detail:
      'For standard weather-index perils, individual farmer intimation is not required (Para 5.2.7). Claims are processed on NCIP after certified weather data finalisation and remitted directly to beneficiary accounts.',
  },
];

export const RWBCIS_WEATHER_PARAMETERS = [
  {
    id: 'deficit-rainfall',
    name: 'Deficit Rainfall',
    icon: 'CloudOff',
    description:
      'Aggregate cumulative rainfall falling below a predefined phase strike threshold during critical sowing, vegetative, or flowering stages.',
    guidelineRef: 'Para 5.2 (a)',
  },
  {
    id: 'excess-rainfall',
    name: 'Excess & Unseasonal Rainfall',
    icon: 'CloudRain',
    description:
      'Heavy or unseasonal cumulative rainfall (e.g., over consecutive days) exceeding phase strike thresholds and risking waterlogging or lodging.',
    guidelineRef: 'Para 5.2 (a)',
  },
  {
    id: 'dry-spells',
    name: 'Dry Spells / Consecutive Dry Days',
    icon: 'Sun',
    description:
      'Extended stretches of consecutive dry days (days with rainfall at or below the notified threshold, such as ≤2.5 mm) during moisture-sensitive phases.',
    guidelineRef: 'Para 5.2 (a) & Annexure-1',
  },
  {
    id: 'temperature',
    name: 'Temperature Variations (Heat / Low Temp)',
    icon: 'Thermometer',
    description:
      'Extreme high temperature (heat wave / terminal heat stress) or low temperature / frost deviations adversely affecting crop phenology.',
    guidelineRef: 'Para 5.2 (b)',
  },
  {
    id: 'humidity',
    name: 'Relative Humidity',
    icon: 'Droplets',
    description:
      'Sustained abnormal relative humidity levels linked to disease outbreaks, pollination disruption, or physiological crop stress.',
    guidelineRef: 'Para 5.2 (c)',
  },
  {
    id: 'wind-speed',
    name: 'High Wind Speed',
    icon: 'Wind',
    description:
      'Excessive wind velocity events that may damage standing stalks, horticultural canopies, or fruit set (often via notified trigger or optional add-on cover).',
    guidelineRef: 'Para 5.2 (d) & 5.2.1',
  },
];

export const SCHEME_COMPARISON_ROWS = [
  {
    aspect: 'Assessment Basis',
    pmfby: 'Yield-based (actual yield vs threshold yield via CCE & YES-Tech).',
    rwbcis: 'Weather-index-based (recorded AWS/ARG weather parameters as yield proxy).',
  },
  {
    aspect: 'Unit of Insurance',
    pmfby: 'Insurance Unit (IU) — Village / Village Panchayat for major crops.',
    rwbcis: 'Reference Weather Unit Area (RUA) — Block / Taluka / Revenue Circle.',
  },
  {
    aspect: 'Primary Data Source',
    pmfby: 'Crop Cutting Experiments (CCEs) & approved remote-sensing inputs.',
    rwbcis: 'Certified Reference Weather Station (RWS) & Back-up Weather Station (BWS).',
  },
  {
    aspect: 'Individual Loss Intimation',
    pmfby: 'Required within 72 hours for localized calamities & post-harvest losses.',
    rwbcis: 'Not required for weather-index perils; required for optional Add-on covers (hailstorm/cloudburst).',
  },
  {
    aspect: 'Uniform Base Premium Cap',
    pmfby: 'Max 2% Kharif, 1.5% Rabi, 5% Annual Commercial / Horticultural.',
    rwbcis: 'Aligned with PMFBY Para 13 caps (2% Kharif, 1.5% Rabi, 5% Commercial/Horticultural). Optional add-on premium borne by farmer unless State subsidizes.',
  },
  {
    aspect: 'Dispute Resolution',
    pmfby: 'DLMC / STAC / TAC yield dispute protocols.',
    rwbcis: 'Weather data anomaly flagged within 7 days; resolved in 7 days via Arbitration Committee / STAC / TAC (Para 19).',
  },
];

/**
 * State-level RWBCIS & WINDS implementation notes grounded in official PIB releases.
 * IMPORTANT: District- and crop-level active notifications are NOT hard-coded as active
 * unless verified from a live state notification PDF/API.
 */
export const STATE_SCHEME_AVAILABILITY = [
  { state: 'Himachal Pradesh', pmfby: 'Active', rwbcis: 'WINDS / Notified Horticultural Context', note: 'Highlighted by PIB for WINDS weather framework & RWBCIS horticultural notifications; verify active district/crop list on pmfby.gov.in.' },
  { state: 'Uttarakhand', pmfby: 'Active', rwbcis: 'WINDS / State-Notified Context', note: 'Highlighted by PIB for WINDS progress; check active seasonal term sheets per district.' },
  { state: 'Kerala', pmfby: 'Active', rwbcis: 'WINDS / State-Notified Context', note: 'Highlighted by PIB for WINDS weather station expansion; verify notified crops on pmfby.gov.in.' },
  { state: 'Assam', pmfby: 'Active', rwbcis: 'WINDS / State-Notified Context', note: 'Highlighted by PIB for WINDS implementation; verify current RWBCIS district notification.' },
  { state: 'Rajasthan', pmfby: 'Active', rwbcis: 'WINDS / State-Notified Context', note: 'Highlighted by PIB for WINDS implementation alongside major PMFBY coverage; confirm district-level scheme per season.' },
  { state: 'Maharashtra', pmfby: 'Active', rwbcis: 'Verify District Notification', note: 'Major PMFBY & YES-Tech state; RWBCIS notification applies only to specific state-notified crops/RUAs.' },
  { state: 'Madhya Pradesh', pmfby: 'Active', rwbcis: 'Notification Data Unavailable', note: 'Major PMFBY state; live district-level RWBCIS term-sheet availability must be verified on pmfby.gov.in.' },
  { state: 'Uttar Pradesh', pmfby: 'Active', rwbcis: 'Notification Data Unavailable', note: 'Confirm whether RWBCIS is notified for your specific block/horticultural crop on pmfby.gov.in.' },
  { state: 'Chhattisgarh', pmfby: 'Active', rwbcis: 'Notification Data Unavailable', note: 'Confirm active district/crop RWBCIS notifications on pmfby.gov.in.' },
  { state: 'Andhra Pradesh', pmfby: 'Active', rwbcis: 'Notification Data Unavailable', note: 'Confirm active district/crop RWBCIS notifications on pmfby.gov.in.' },
  { state: 'West Bengal', pmfby: 'Rejoined (Kharif 2026)', rwbcis: 'Notification Data Unavailable', note: 'Rejoined PMFBY Kharif 2026; check state portal for weather-based notifications.' },
  { state: 'Bihar', pmfby: 'Returning (Rabi 2026–27)', rwbcis: 'Notification Data Unavailable', note: 'Announced return to PMFBY starting Rabi 2026–27; verify RWBCIS status.' },
  { state: 'Gujarat', pmfby: 'Non-Participating', rwbcis: 'Non-Participating', note: 'Administers state-level relief frameworks (check current season state announcements).' },
  { state: 'Punjab', pmfby: 'Non-Participating', rwbcis: 'Non-Participating', note: 'Historically has not implemented PMFBY/RWBCIS.' },
  { state: 'Telangana', pmfby: 'Non-Participating', rwbcis: 'Non-Participating', note: 'Historically opted out in favour of state-level support frameworks.' },
];

export const RWBCIS_RESOURCES = [
  {
    id: 'rwbcis-revised-guidelines',
    title: 'RWBCIS Revised Operational Guidelines (Official PDF)',
    category: 'RWBCIS Guidelines',
    fileType: 'PDF',
    size: '345 KB',
    source: 'pmfby.gov.in',
    url: OFFICIAL_LINKS.rwbcisGuidelinesPdf,
    summary:
      'Complete 19-page revised official operational guidelines covering weather perils, RUA/RWS/BWS standards, add-on covers, dispute timelines, claim formulas, and Annexure-1 illustrative term sheets.',
  },
  {
    id: 'winds-portal-resource',
    title: 'WINDS Portal – Weather Information Network Data Systems',
    category: 'Weather Data & Tech',
    fileType: 'Portal',
    size: 'Web',
    source: 'pmfby.gov.in/winds/',
    url: OFFICIAL_LINKS.windsPortal,
    summary:
      'Official national network of Automatic Weather Stations (AWS) and Automatic Rain Gauges (ARGs) supporting hyper-local weather-based insurance.',
  },
  {
    id: 'winds-documents-resource',
    title: 'Official WINDS Documents & Technical Manuals',
    category: 'Weather Data & Tech',
    fileType: 'Portal',
    size: 'Web',
    source: 'pmfby.gov.in/windsDocuments',
    url: OFFICIAL_LINKS.windsDocuments,
    summary:
      'Official document repository for WINDS standards, implementation manuals, and weather data integration guidelines.',
  },
  {
    id: 'pmfby-guidelines-ref',
    title: 'Revised PMFBY Operational Guidelines (Cross-referenced by RWBCIS)',
    category: 'PMFBY & RWBCIS',
    fileType: 'PDF',
    size: 'PDF',
    source: 'pmfby.amnex.co.in',
    url: OFFICIAL_LINKS.operationalGuidelinesPdf,
    summary:
      'Referenced throughout the RWBCIS guidelines for farmer coverage (Para 3), Sum Insured (Para 12), base premium caps (Para 13), and grievance redressal (Para 30).',
  },
];
