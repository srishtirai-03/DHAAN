import { OFFICIAL_LINKS } from './officialLinks';

export const NAV_ITEMS = [
  {
    id: 'home',
    label: { en: 'Home', hi: 'होम' },
    path: '/',
  },
  {
    id: 'about',
    label: { en: 'Schemes', hi: 'योजनाएं' },
    path: '/about',
    children: [
      { label: { en: 'PMFBY (Yield-Based Insurance)', hi: 'पीएमएफबीवाई (उपज आधारित बीमा)' }, path: '/about' },
      { label: { en: 'RWBCIS (Weather-Based Insurance)', hi: 'आरडब्ल्यूबीसीआईएस (मौसम आधारित बीमा)' }, path: '/rwbcis' },
      { label: { en: 'PMFBY vs RWBCIS Comparison', hi: 'पीएमएफबीवाई बनाम आरडब्ल्यूबीसीआईएस' }, path: '/#schemes' },
      { label: { en: 'Scheme Discovery Checker', hi: 'योजना पात्रता खोजें' }, path: '/premium-calculator#discovery' },
      { label: { en: 'RWBCIS Guidelines (PDF)', hi: 'आरडब्ल्यूबीसीआईएस दिशानिर्देश (PDF)' }, href: OFFICIAL_LINKS.rwbcisGuidelinesPdf, external: true },
    ],
  },
  {
    id: 'farmer-corner',
    label: { en: 'Farmer Corner', hi: 'किसान कॉर्नर' },
    path: '/farmer-corner',
    children: [
      { label: { en: 'Farmer Enrollment Guide', hi: 'किसान पंजीकरण मार्गदर्शन' }, path: '/farmer-corner' },
      { label: { en: 'Premium Calculator', hi: 'प्रीमियम कैलकुलेटर' }, path: '/premium-calculator' },
      { label: { en: 'Application Status', hi: 'आवेदन स्थिति' }, path: '/application-status' },
      { label: { en: 'Report Crop Loss', hi: 'फसल क्षति सूचना' }, path: '/crop-loss-reporting' },
      { label: { en: 'Official Farmer Registration', hi: 'आधिकारिक किसान पंजीकरण' }, href: OFFICIAL_LINKS.farmerCorner, external: true },
    ],
  },
  {
    id: 'documents',
    label: { en: 'Documents', hi: 'दस्तावेज़' },
    path: '/documents',
    children: [
      { label: { en: 'Operational Guidelines', hi: 'परिचालन दिशानिर्देश' }, path: '/documents?category=Guidelines' },
      { label: { en: 'Tutorials & Learning Centre', hi: 'ट्यूटोरियल एवं प्रशिक्षण केंद्र' }, path: '/tutorials' },
      { label: { en: 'Technical Manuals', hi: 'तकनीकी नियमावली' }, path: '/documents?category=Manual' },
      { label: { en: 'Official Reports (ZIP)', hi: 'आधिकारिक रिपोर्ट्स' }, path: '/documents?category=Report' },
      { label: { en: 'Circulars (Official)', hi: 'परिपत्र (आधिकारिक)' }, href: OFFICIAL_LINKS.circulars, external: true },
    ],
  },
  {
    id: 'dashboard',
    label: { en: 'Dashboard', hi: 'डैशबोर्ड' },
    path: '/dashboard',
  },
  {
    id: 'reports',
    label: { en: 'Reports', hi: 'रिपोर्ट्स' },
    path: '/dashboard#reports',
    children: [
      { label: { en: 'National Overview & Map', hi: 'राष्ट्रीय सारांश एवं मानचित्र' }, path: '/dashboard' },
      { label: { en: 'State Participation Map', hi: 'राज्यवार भागीदारी मानचित्र' }, path: '/dashboard#state-coverage' },
      { label: { en: 'Downloadable Official Reports', hi: 'आधिकारिक रिपोर्ट्स डाउनलोड' }, path: '/dashboard#reports' },
      { label: { en: 'Official State-wise Report', hi: 'आधिकारिक राज्यवार रिपोर्ट' }, href: OFFICIAL_LINKS.stateWiseReport, external: true },
    ],
  },
  {
    id: 'partners',
    label: { en: 'Enrollment Partners', hi: 'नामांकन भागीदार' },
    path: '/insurance-directory',
    children: [
      { label: { en: 'Insurance Company Directory', hi: 'बीमा कंपनी निर्देशिका' }, path: '/insurance-directory' },
      { label: { en: 'Bank Branch Channels', hi: 'बैंक शाखा निर्देशिका' }, path: '/insurance-directory#banks' },
      { label: { en: 'Official Insurer Directory', hi: 'आधिकारिक बीमा कंपनी सूची' }, href: OFFICIAL_LINKS.insuranceCompanies, external: true },
      { label: { en: 'Official Bank Directory', hi: 'आधिकारिक बैंक सूची' }, href: OFFICIAL_LINKS.bankDirectory, external: true },
    ],
  },
  {
    id: 'related',
    label: { en: 'Related Links', hi: 'संबंधित लिंक' },
    path: '/help',
    children: [
      { label: { en: 'Ministry of Agriculture', hi: 'कृषि एवं किसान कल्याण मंत्रालय' }, href: OFFICIAL_LINKS.ministryAgri, external: true },
      { label: { en: 'Government of India', hi: 'भारत सरकार पोर्टल' }, href: OFFICIAL_LINKS.indiaGov, external: true },
      { label: { en: 'Digital India', hi: 'डिजिटल इंडिया' }, href: OFFICIAL_LINKS.digitalIndia, external: true },
      { label: { en: 'Soil Health Card', hi: 'मृदा स्वास्थ्य कार्ड' }, href: OFFICIAL_LINKS.soilHealthCard, external: true },
      { label: { en: 'e-NAM', hi: 'ई-नाम (e-NAM)' }, href: OFFICIAL_LINKS.enam, external: true },
      { label: { en: 'YES-Tech Portal', hi: 'यस-टेक पोर्टल' }, href: OFFICIAL_LINKS.yestechPortal, external: true },
    ],
  },
  {
    id: 'help',
    label: { en: 'Help & Support', hi: 'सहायता एवं समर्थन' },
    path: '/help',
    children: [
      { label: { en: 'Tutorials & Learning Centre', hi: 'ट्यूटोरियल एवं प्रशिक्षण केंद्र' }, path: '/tutorials' },
      { label: { en: 'FAQs & Resources', hi: 'अक्सर पूछे जाने वाले प्रश्न' }, path: '/help' },
      { label: { en: 'Contact & Grievance Support', hi: 'संपर्क एवं शिकायत निवारण' }, path: '/contact' },
      { label: { en: 'Krishi Rakshak Helpline (14447)', hi: 'कृषि रक्षक हेल्पलाइन (14447)' }, path: '/contact#helpline' },
      { label: { en: 'Official KRPH Portal', hi: 'आधिकारिक केआरपीएच पोर्टल' }, href: OFFICIAL_LINKS.krph, external: true },
    ],
  },
];

export const SEARCHABLE_INDEX = [
  { title: 'Home', description: 'DHAAN homepage, PMFBY & RWBCIS schemes, farmer services, apps, guidelines and dashboard', path: '/', type: 'Page' },
  { title: 'About PMFBY', description: 'Yield-based crop insurance overview, objectives, coverage and premium caps', path: '/about', type: 'Scheme' },
  { title: 'RWBCIS – Weather-Based Crop Insurance', description: 'Restructured Weather Based Crop Insurance Scheme: parameters, RUA/RWS/BWS workflow, add-ons and claim formula', path: '/rwbcis', type: 'Scheme' },
  { title: 'Farmer Corner', description: 'Enrollment steps, required documents and direct official registration link', path: '/farmer-corner', type: 'Service' },
  { title: 'Insurance Premium Calculator', description: 'Statutory PMFBY farmer share cap calculator and direct official tool link', path: '/premium-calculator', type: 'Tool' },
  { title: 'Application Status', description: 'Tracking workflow guide and direct link to official Application Search', path: '/application-status', type: 'Service' },
  { title: 'Crop Loss Reporting', description: '72-hour localized calamity checklist and direct official reporting links', path: '/crop-loss-reporting', type: 'Service' },
  { title: 'Documents & Operational Guidelines', description: 'Verified official PDF guidelines, manuals, circulars and report archives', path: '/documents', type: 'Documents' },
  { title: 'Tutorials & Learning Centre', description: '7 official PMFBY tutorial videos and 20 verified PDF user manuals', path: '/tutorials', type: 'Tutorials' },
  { title: 'Agricultural Insurance Dashboard', description: 'Verified PIB national figures, interactive Leaflet India map and official reports', path: '/dashboard', type: 'Dashboard' },
  { title: 'Insurance Company & Bank Directory', description: 'Direct official insurer & bank branch directories and partner overview', path: '/insurance-directory', type: 'Directory' },
  { title: 'Help, FAQs & LMS Tutorials', description: 'Frequently asked questions, learning modules and policy references', path: '/help', type: 'Support' },
  { title: 'Contact & Grievance Support (14447)', description: 'Krishi Rakshak Helpline, WhatsApp Chatbot and grievance escalation channels', path: '/contact', type: 'Support' },
  { title: 'Farmer App (Crop Insurance)', description: 'Official Google Play Android application for farmers', path: '/#digital-apps', type: 'App' },
  { title: 'AIDE App', description: 'Official doorstep enrollment & e-KYC Android app for intermediaries', path: '/#digital-apps', type: 'App' },
  { title: 'CCE App', description: 'Official Crop Cutting Experiments Android utility for yield estimation', path: '/#digital-apps', type: 'App' },
  { title: 'CLAP Web Portal', description: 'Crop Loss Assessment Platform for localized damage surveys', path: '/#digital-apps', type: 'App' },
  { title: 'WINDS Portal', description: 'Weather Information Network Data Systems portal', path: '/#digital-apps', type: 'App' },
];
