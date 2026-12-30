/**
 * Verified PMFBY & Crop Insurance Knowledge Base for RAG retrieval.
 * Sourced from official PMFBY Operational Guidelines, pmfby.gov.in verified routes,
 * and Press Information Bureau (PIB) releases.
 */

export const KNOWLEDGE_CHUNKS = [
  {
    id: 'pmfby-overview',
    title: 'About PMFBY & Core Objectives',
    keywords: ['what is pmfby', 'pmfby', 'fasal bima', 'scheme', 'overview', 'objectives', 'about', 'पीएमएफबीवाई', 'फसल बीमा', 'योजना'],
    content:
      'Pradhan Mantri Fasal Bima Yojana (PMFBY) is the Government of India crop insurance scheme administered by the Ministry of Agriculture and Farmers Welfare. Launched in Kharif 2016, it protects farmers against non-preventable natural risks from pre-sowing to post-harvest stages, stabilizes farm incomes, encourages modern agricultural practices, and sustains institutional agricultural credit. Up to Rabi 2025–26, over 92.46 crore farmer applications have been insured and more than ₹2.06 lakh crore in claims paid (Source: PIB).',
    source: 'PMFBY Operational Guidelines & PIB Releases',
    links: [
      { label: 'About PMFBY', url: 'https://pmfby.gov.in/aboutus', internal: false },
      { label: 'Operational Guidelines (PDF)', url: 'https://pmfby.amnex.co.in/pmfby/pdf/operational_guidelines_pmfby.pdf', internal: false },
    ],
  },
  {
    id: 'rwbcis',
    title: 'RWBCIS – Restructured Weather Based Crop Insurance Scheme (Official Guidelines)',
    keywords: [
      'rwbcis', 'weather', 'weather-based', 'weather based', 'parametric', 'rainfall', 'deficit rainfall',
      'excess rainfall', 'dry spell', 'temperature', 'humidity', 'wind', 'winds', 'rua', 'rws', 'bws',
      'term sheet', 'notional payout', 'add-on', 'hailstorm', 'cloudburst', 'difference', 'compare',
      'आरडब्ल्यूबीसीआईएस', 'मौसम', 'आधारित', 'वर्षा', 'तापमान', 'नमी', 'हवा', 'अंतर',
    ],
    content:
      'RWBCIS (Restructured Weather Based Crop Insurance Scheme) uses weather parameters recorded by accredited Automatic Weather Stations (AWS) and Automatic Rain Gauges (ARG) as a "proxy" for crop yields to compensate insured cultivators for deemed losses (Para 1). It operates on an Area Approach within a Reference Weather Unit Area (RUA — Block/Taluka/Revenue Circle) mapped to a primary Reference Weather Station (RWS) and mandatory Back-up Weather Station (BWS) (Para 7 & 18). Indicative perils under Para 5.2 include deficit rainfall, excess/unseasonal rainfall, dry spells/consecutive dry days, high/low temperature, relative humidity, and wind speed — actual perils depend on the notified State/SLTC term sheet. Unlike PMFBY (yield-based via CCE/YES-Tech), standard weather-index claims do NOT require individual farmer loss intimation (Para 5.2.7) and follow the Para 21.5 formula: Claims per Unit = (Observed − Notified Index difference) × Notional Payout. Base farmer premium caps align with PMFBY Para 13 (max 2% Kharif, 1.5% Rabi, 5% Commercial/Horticultural). Optional Add-on covers for hailstorm, cloudburst, and predefined high wind speed (Para 5.2.1) DO require individual loss intimation and carry separate notional premiums borne by willing farmers unless State-subsidized. Dispute rule (Para 19): weather data anomalies must be flagged within 7 days and resolved within the next 7 days by the Arbitration Committee / STAC / TAC.',
    source: 'RWBCIS Revised Operational Guidelines (pmfby.gov.in/pdf/RWBCIS_Revised_Guidelines_1.pdf)',
    links: [
      { label: 'RWBCIS Details Page', url: '/rwbcis', internal: true },
      { label: 'RWBCIS Revised Guidelines (PDF)', url: 'https://pmfby.gov.in/pdf/RWBCIS_Revised_Guidelines_1.pdf', internal: false },
      { label: 'RWBCIS Calculator & Discovery', url: '/premium-calculator?scheme=RWBCIS', internal: true },
      { label: 'WINDS Portal', url: 'https://pmfby.gov.in/winds/', internal: false },
    ],
  },
  {
    id: 'rwbcis-vs-pmfby',
    title: 'PMFBY vs RWBCIS Comparison',
    keywords: ['difference between pmfby and rwbcis', 'pmfby vs rwbcis', 'different from pmfby', 'compare schemes', 'yield vs weather', 'अंतर', 'तुलना'],
    content:
      'Key differences: (1) Assessment: PMFBY is yield-based (actual yield vs threshold yield via CCE/YES-Tech), whereas RWBCIS is weather-index-based using certified AWS/ARG readings as yield proxy. (2) Insurance Unit: PMFBY generally uses Village/Panchayat Insurance Units (IUs); RWBCIS uses Block/Taluka/Revenue Circle Reference Weather Unit Areas (RUAs). (3) Loss Intimation: PMFBY requires 72-hour intimation for localized calamities/post-harvest loss; RWBCIS does not require individual intimation for weather-index perils (only for optional Add-on covers like hailstorm/cloudburst). (4) Base Premium Caps: Both follow uniform Para 13 caps (2% Kharif, 1.5% Rabi, 5% Commercial/Horticultural). Always confirm which scheme is actually notified for your district, crop, and season before enrolling.',
    source: 'PMFBY & RWBCIS Revised Operational Guidelines',
    links: [
      { label: 'Compare Schemes', url: '/#schemes', internal: true },
      { label: 'RWBCIS Details', url: '/rwbcis', internal: true },
      { label: 'PMFBY Details', url: '/about', internal: true },
    ],
  },
  {
    id: 'eligibility-enrollment',
    title: 'Eligibility & How to Apply for Crop Insurance',
    keywords: ['apply', 'enroll', 'enrollment', 'register', 'registration', 'eligible', 'eligibility', 'loanee', 'non-loanee', 'sharecropper', 'tenant', 'kcc', 'आवेदन', 'पंजीकरण', 'पात्रता', 'कैसे'],
    content:
      'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas are eligible. Under revamped norms, participation is voluntary for both loanee (KCC) and non-loanee farmers subject to seasonal opt-out timelines. Farmers can apply online via PMFBY Guest Farmer Registration, through their bank branch/PACS, via Common Service Centres (CSCs), through authorized AIDE app agents, or via the official Crop Insurance Android App.',
    source: 'pmfby.gov.in Farmer Registration Guidelines',
    links: [
      { label: 'Official Farmer Registration', url: 'https://pmfby.gov.in/farmerRegistrationForm', internal: false },
      { label: 'Farmer Corner Guide', url: '/farmer-corner', internal: true },
      { label: 'Crop Insurance App (Play Store)', url: 'https://play.google.com/store/apps/details?id=in.farmguide.farmerapp.central', internal: false },
    ],
  },
  {
    id: 'premium-calculation',
    title: 'Premium Calculation Rules & Statutory Caps',
    keywords: ['premium', 'calculate', 'calculator', 'cost', 'rate', 'percent', 'share', 'subsidy', 'sum insured', 'kharif', 'rabi', 'horticultural', 'प्रीमियम', 'कैलकुलेटर', 'गणना', 'कितना'],
    content:
      'Under PMFBY, farmers pay a uniform maximum premium share of the Sum Insured (or actual actuarial rate, whichever is lower): 2.0% for all Kharif foodgrain and oilseed crops, 1.5% for all Rabi foodgrain and oilseed crops, and 5.0% for annual commercial and horticultural crops. The remaining actuarial premium balance is subsidized by Central and State Governments. Exact notified Sum Insured values vary by state, district, and crop.',
    source: 'PMFBY Operational Guidelines',
    links: [
      { label: 'Official PMFBY Premium Calculator', url: 'https://pmfby.gov.in/premiumCalculator', internal: false },
      { label: 'Statutory Cap Calculator', url: '/premium-calculator', internal: true },
    ],
  },
  {
    id: 'crop-loss-reporting',
    title: 'Crop Loss Reporting & 72-Hour Deadline',
    keywords: ['loss', 'damage', 'damaged', 'report', 'hailstorm', 'flood', 'inundation', 'drought', 'rain', 'landslide', 'fire', 'pest', '72', 'post-harvest', 'localized', 'क्षति', 'नुकसान', 'खराब', 'ओलावृष्टि', 'बाढ़', 'सूखा'],
    content:
      'Risks covered include prevented sowing, standing crop yield loss, post-harvest losses (up to 14 days for cut-and-spread crops affected by cyclone/unseasonal rain), and localized calamities (hailstorm, landslide, inundation, cloudburst, natural fire). For localized calamities and post-harvest losses, farmers must intimate damage within 72 hours through the official Crop Loss Reporting form, the Crop Insurance Mobile App (with photos), the Krishi Rakshak Helpline (14447), or in writing to their bank branch / local agriculture office. Keep your Policy/Receipt ID, incident date, affected Khasra/survey number, and damage photos ready.',
    source: 'PMFBY Operational Guidelines & KRPH Protocol',
    links: [
      { label: 'Official Report Crop Loss Form', url: 'https://pmfby.gov.in/claim/reportCropLoss', internal: false },
      { label: 'Crop Loss Guide', url: '/crop-loss-reporting', internal: true },
      { label: 'Krishi Rakshak Portal (KRPH)', url: 'https://pmfby.gov.in/krph/', internal: false },
    ],
  },
  {
    id: 'application-claim-status',
    title: 'Checking Application & Claim Status',
    keywords: ['status', 'track', 'claim', 'application', 'policy', 'receipt', 'payout', 'disbursement', 'approved', 'pending', 'स्थिति', 'दावा', 'ट्रैक', 'पॉलिसी'],
    content:
      'Farmers can track application verification stages, policy approval, and claim payout status using their Application/Policy Receipt Number on the official PMFBY Application Search page, through Farmer Login, via the official Crop Insurance Android App, or by calling toll-free helpline 14447. Do not rely on unofficial third-party sites for personal policy lookups.',
    source: 'pmfby.gov.in Application Search & KRPH',
    links: [
      { label: 'Official Application Search', url: 'https://pmfby.gov.in/applicationSearch', internal: false },
      { label: 'Farmer Login (Official)', url: 'https://pmfby.gov.in/farmerLogin', internal: false },
      { label: 'Application Status Guide', url: '/application-status', internal: true },
    ],
  },
  {
    id: 'required-documents',
    title: 'Required Documents for Enrollment & Claims',
    keywords: ['document', 'documents', 'aadhaar', 'passbook', 'land', 'khasra', 'khatauni', 'ror', 'sowing', 'kyc', 'ekyc', 'दस्तावेज़', 'कागज', 'आधार'],
    content:
      'Typical required documents for PMFBY enrollment include: (1) Aadhaar Card / approved ID for e-KYC, (2) Bank account passbook front page matching the farmer name, (3) Land ownership record (RoR / Khatauni / Khasra) or valid tenancy/sharecropper agreement, (4) Sowing declaration/certificate for notified crops, and (5) Active mobile number for OTP and SMS updates. For crop-loss intimations, keep your policy receipt ID, date of event, and clear field photographs ready.',
    source: 'PMFBY Enrollment Checklist',
    links: [
      { label: 'Farmer Corner Checklist', url: '/farmer-corner', internal: true },
      { label: 'Official Farmer Registration', url: 'https://pmfby.gov.in/farmerRegistrationForm', internal: false },
    ],
  },
  {
    id: 'state-schemes',
    title: 'State-wise PMFBY Participation Status',
    keywords: ['state', 'states', 'available', 'madhya pradesh', 'maharashtra', 'rajasthan', 'uttar pradesh', 'haryana', 'karnataka', 'gujarat', 'bihar', 'west bengal', 'punjab', 'telangana', 'jharkhand', 'odisha', 'chhattisgarh', 'tamil nadu', 'kerala', 'राज्य'],
    content:
      'PMFBY is voluntary for States and Union Territories. Participating states include Madhya Pradesh, Maharashtra, Rajasthan, Uttar Pradesh, Haryana, Karnataka, Odisha, Chhattisgarh, Tamil Nadu, Kerala, Andhra Pradesh, Assam, Jharkhand, Himachal Pradesh, Uttarakhand, Goa, Jammu & Kashmir, and North-East states. West Bengal rejoined from Kharif 2026 and Bihar announced return starting Rabi 2026–27. Historically non-participating states include Gujarat, Punjab, and Telangana (which operate state-level support/relief mechanisms). Farmers should always confirm current seasonal notified districts and crops on the official portal.',
    source: 'PIB Releases & PMFBY State-wise Reports',
    links: [
      { label: 'Interactive India Map', url: '/dashboard#state-coverage', internal: true },
      { label: 'Official State-wise Report', url: 'https://pmfby.gov.in/adminStatistics/stateWiseReport', internal: false },
    ],
  },
  {
    id: 'grievance-helpline',
    title: 'Grievance Redressal, KRPH & Helpline 14447',
    keywords: ['grievance', 'complaint', 'help', 'helpline', 'support', '14447', 'whatsapp', '7065514447', 'contact', 'krph', 'issue', 'escalate', 'शिकायत', 'हेल्पलाइन', 'मदद', 'सहायता', 'नंबर'],
    content:
      'For human assistance, queries, crop-loss intimation, or grievances, farmers can call the national toll-free Krishi Rakshak Helpline at 14447 or message the official WhatsApp Support Chatbot at +91 7065514447. Formal grievance escalation follows three levels: (1) Bank branch / CSC / assigned Insurance Company desk, (2) Krishi Rakshak Portal & Helpline (14447), and (3) District/State Level Grievance Redressal Committees (DGRC / SGRC).',
    source: 'Krishi Rakshak Portal & Helpline (KRPH)',
    links: [
      { label: 'Official KRPH Portal', url: 'https://pmfby.gov.in/krph/', internal: false },
      { label: 'WhatsApp Bot (+91 7065514447)', url: 'https://wa.me/917065514447', internal: false },
      { label: 'Contact & Grievance Support', url: '/contact', internal: true },
    ],
  },
  {
    id: 'tutorials-lms',
    title: 'Official Tutorials, Videos & Learning Resources',
    keywords: ['tutorial', 'tutorials', 'video', 'videos', 'learn', 'training', 'lms', 'manual', 'pdf', 'guide', 'bank admin', 'cce', 'ट्यूटोरियल', 'वीडियो', 'सीखें'],
    content:
      'This portal includes the Tutorials & Learning Centre hosting all 7 official PMFBY MP4 training videos (for Bank Branch Head, Bank Branch User, Bank State Admin, and Bank HQ Admin) and 20 verified official PDF manuals covering State Government, Banks, Cooperatives, RRBs, PACS, Insurance Companies, and CCE App primary workers.',
    source: 'pmfby.gov.in/tutorials',
    links: [
      { label: 'Tutorials & Learning Centre', url: '/tutorials', internal: true },
      { label: 'Official PMFBY LMS', url: 'https://pmfby.gov.in/lms/', internal: false },
    ],
  },
];

const STOP_WORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'for', 'to', 'in', 'of', 'my',
  'i', 'me', 'can', 'do', 'how', 'what', 'are', 'with', 'from', 'if', 'about', 'by', 'it',
]);

/**
 * Lightweight deterministic lexical + phrase RAG retriever.
 */
export function retrieveRelevantChunks(query, topK = 3) {
  const q = String(query || '').toLowerCase();
  const tokens = q
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
    let score = 0;
    for (const kw of chunk.keywords) {
      if (q.includes(kw)) {
        score += kw.includes(' ') ? 6 : 3;
      }
    }
    const textLower = `${chunk.title} ${chunk.content}`.toLowerCase();
    for (const tok of tokens) {
      if (textLower.includes(tok)) score += 1;
    }
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score > 0).slice(0, topK).map((s) => s.chunk);
  return top.length > 0 ? top : [KNOWLEDGE_CHUNKS[0], KNOWLEDGE_CHUNKS[8]];
}
