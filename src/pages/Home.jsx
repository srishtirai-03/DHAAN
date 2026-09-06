import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

/* ================================================================
   DHAAN Landing Page
   Premium agri-fintech landing with 3D crop explorer,
   interactive map, stakeholder grid, and impact metrics.
   ================================================================ */

// ── SVG Brand Logo ──────────────────────────────────────────────
function DhaanLogo({ size = 36, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 36 36" fill="currentColor">
      <path d="M18 34C18 34 16.5 24 9 20C1.5 16 2 4 2 4C2 4 13 4 18 13C23 4 34 4 34 4C34 4 34.5 16 27 20C19.5 24 18 34 18 34Z" fill="#18381c" />
      <path d="M18 34V15" stroke="#fbfcf9" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

// ── Inline Icons (Lucide-style SVG) ─────────────────────────────
const Icon = ({ name, size = 20, className = '' }) => {
  const paths = {
    arrowRight: <path d="M5 12h14M12 5l7 7-7 7" />,
    play: <polygon points="5 3 19 12 5 21 5 3" />,
    sprout: <><path d="M7 20h10" /><path d="M10 20c5.5-2.5.8-6.4 3-10" /><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" /><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" /></>,
    shieldCheck: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>,
    barChart: <><line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="16" /></>,
    wheat: <><path d="M2 22 16 8" /><path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" /><path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" /><path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" /></>,
    camera: <><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></>,
    cpu: <><rect x="4" y="4" width="16" height="16" rx="2" ry="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" /><line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" /><line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" /><line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" /></>,
    satellite: <><path d="M13 7 9 3 3 9l4 4" /><path d="m17 11 4 4-6 6-4-4" /><path d="m8 12 4 4" /><path d="m16 8-3-3" /><circle cx="18.5" cy="5.5" r="2.5" /></>,
    user: <><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
    compass: <><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></>,
    network: <><rect x="16" y="16" width="6" height="6" rx="1" /><rect x="2" y="16" width="6" height="6" rx="1" /><rect x="9" y="2" width="6" height="6" rx="1" /><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" /><path d="M12 12V8" /></>,
    fileCheck: <><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="m9 15 2 2 4-4" /></>,
    building: <><rect x="4" y="2" width="16" height="20" rx="2" ry="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01" /><path d="M16 6h.01" /><path d="M12 6h.01" /><path d="M12 10h.01" /><path d="M12 14h.01" /><path d="M16 10h.01" /><path d="M16 14h.01" /><path d="M8 10h.01" /><path d="M8 14h.01" /></>,
    heart: <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />,
    mapPin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
    alertTriangle: <><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>,
    lightbulb: <><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /><path d="M9 18h6" /><path d="M10 22h4" /></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></>,
    checkCheck: <><path d="M18 6 7 17l-5-5" /><path d="m22 10-7.5 7.5L13 16" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></>,
    landmark: <><line x1="3" y1="22" x2="21" y2="22" /><line x1="6" y1="18" x2="6" y2="11" /><line x1="10" y1="18" x2="10" y2="11" /><line x1="14" y1="18" x2="14" y2="11" /><line x1="18" y1="18" x2="18" y2="11" /><polygon points="12 2 20 7 4 7" /></>,
    cloudRain: <><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" /><path d="M16 14v6" /><path d="M8 14v6" /><path d="M12 16v6" /></>,
    chevronRight: <polyline points="9 18 15 12 9 6" />,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
    youtube: <><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></>,
    twitter: <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />,
    crosshair: <><circle cx="12" cy="12" r="10" /><line x1="22" y1="12" x2="18" y2="12" /><line x1="6" y1="12" x2="2" y2="12" /><line x1="12" y1="6" x2="12" y2="2" /><line x1="12" y1="22" x2="12" y2="18" /></>,
    flower: <><path d="M12 7.5a4.5 4.5 0 1 1 4.5 4.5M12 7.5A4.5 4.5 0 1 0 7.5 12M12 7.5V9m-4.5 3a4.5 4.5 0 1 0 4.5 4.5M7.5 12H9m7.5 0a4.5 4.5 0 1 1-4.5 4.5m4.5-4.5H15m-3 4.5V15" /><circle cx="12" cy="12" r="3" /></>,
    checkCircle: <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>,
  };
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={className}>
      {paths[name]}
    </svg>
  );
};

// ── Feature Card Data ───────────────────────────────────────────
const schemes = [
  { icon: 'wheat', title: 'PMFBY', subtitle: 'Pradhan Mantri Fasal Bima Yojana', desc: 'Financial support for crop loss due to natural calamities.', color: '#c49a3f', bg: '#fef9e7' },
  { icon: 'sprout', title: 'State Support', subtitle: 'Resilient Rural India', desc: 'Additional state support schemes for farmers.', color: '#2e5c32', bg: '#ecf0e8' },
  { icon: 'cloudRain', title: 'Climate Risk', subtitle: 'Weather Plus Insurance', desc: 'Climate risk coverage for a changing tomorrow.', color: '#2e5c32', bg: '#cdeacc' },
];

const steps = [
  { icon: 'camera', title: 'Capture', desc: 'Crop Images' },
  { icon: 'cpu', title: 'AI Analysis', desc: 'Detects Crop & Damage' },
  { icon: 'satellite', title: 'Cross-Verification', desc: 'GPS, Weather, Satellite' },
  { icon: 'shieldCheck', title: 'Trusted Evidence', desc: 'for Faster Claims' },
];

const stakeholders = [
  { icon: 'user', title: 'Farmers', desc: 'Grow with confidence', bg: '#fef9e7', border: '#f3dc96' },
  { icon: 'network', title: 'Tenant Farmers', desc: 'Inclusive participation', bg: '#ffdad6', border: '#f5c0bb' },
  { icon: 'compass', title: 'Field Agents', desc: 'On-ground verification', bg: '#cdeacc', border: '#a0d39e' },
  { icon: 'fileCheck', title: 'Insurance Cos.', desc: 'Faster, transparent claims', bg: '#eceeeb', border: '#c3c8bf' },
  { icon: 'building', title: 'Govt. Authorities', desc: 'Data for better policies', bg: '#ecf0e8', border: '#a0d39e' },
  { icon: 'heart', title: 'Rural Communities', desc: 'Support & awareness', bg: '#fef9e7', border: '#f3dc96' },
];

const features = [
  { icon: 'sprout', title: 'AI Crop Analytics', color: '#2e5c32', bg: '#ecf0e8' },
  { icon: 'mapPin', title: 'Geo-tagged Evidence', color: '#224727', bg: '#cdeacc' },
  { icon: 'calendar', title: 'Digital Crop Timeline', color: '#537e37', bg: '#ecf0e8' },
  { icon: 'alertTriangle', title: 'Discrepancy Detection', color: '#ba1a1a', bg: '#ffdad6' },
  { icon: 'lightbulb', title: 'Advisory & Insights', color: '#8d6708', bg: '#fef9e7' },
  { icon: 'users', title: 'Multi-Role Access', color: '#2e5c32', bg: '#ecf0e8' },
];

const metrics = [
  { icon: 'users', value: '1,20,000+', label: 'Farmers Onboarded', bg: '#ecf0e8', color: '#152d19' },
  { icon: 'image', value: '3.8 M+', label: 'Crop Images Analyzed', bg: '#ecf0e8', color: '#2e5c32' },
  { icon: 'mapPin', value: '25+', label: 'Districts Covered', bg: '#fef9e7', color: '#8d6708' },
  { icon: 'checkCheck', value: '92%', label: 'Evidence Accuracy', bg: '#cdeacc', color: '#224727' },
];

// ── Crop Catalog for 3D Explorer ────────────────────────────────
const cropCatalog = {
  Paddy: {
    name: 'Paddy',
    hindiName: 'धान',
    latin: 'Oryza sativa',
    stage: 'Flowering Stage',
    season: 'Kharif (Jun – Oct)',
    yield: '4.0 – 6.0 tons/acre',
    risks: 'Flood, Water Stress, Blast Disease',
    insuranceCoverage: 'PMFBY Scale of Finance: ₹42,000/ha',
    waterRequirement: '1100 - 1250 mm',
  },
  Wheat: {
    name: 'Wheat',
    hindiName: 'गेहूं',
    latin: 'Triticum aestivum',
    stage: 'Grain Filling Stage',
    season: 'Rabi (Nov – Apr)',
    yield: '3.5 – 5.0 tons/acre',
    risks: 'Heat Wave, Yellow Rust, Lodging',
    insuranceCoverage: 'PMFBY Scale of Finance: ₹38,000/ha',
    waterRequirement: '450 - 650 mm',
  },
  Maize: {
    name: 'Maize',
    hindiName: 'मक्का',
    latin: 'Zea mays',
    stage: 'Tasseling Stage',
    season: 'Kharif / Spring',
    yield: '2.5 – 4.5 tons/acre',
    risks: 'Fall Armyworm, Drought, Waterlogging',
    insuranceCoverage: 'PMFBY Scale of Finance: ₹34,000/ha',
    waterRequirement: '500 - 800 mm',
  },
  Cotton: {
    name: 'Cotton',
    hindiName: 'कपास',
    latin: 'Gossypium hirsutum',
    stage: 'Boll Formation Stage',
    season: 'Kharif (May – Dec)',
    yield: '1.8 – 2.5 tons/acre',
    risks: 'Pink Bollworm, Whitefly, Moisture Deficit',
    insuranceCoverage: 'PMFBY Scale of Finance: ₹50,000/ha',
    waterRequirement: '700 - 1200 mm',
  },
  Sugarcane: {
    name: 'Sugarcane',
    hindiName: 'गन्ना',
    latin: 'Saccharum officinarum',
    stage: 'Grand Growth Stage',
    season: 'Annual (10–12 mos)',
    yield: '60 – 80 tons/acre',
    risks: 'Red Rot, Drought, Stem Borer',
    insuranceCoverage: 'PMFBY Scale of Finance: ₹72,000/ha',
    waterRequirement: '1500 - 2500 mm',
  },
};

// ── Agro-Climatic Coverage Zones ────────────────────────────────
const agroZones = [
  {
    id: 'north',
    name: 'Indo-Gangetic Wheat-Paddy Belt',
    states: 'Punjab, Haryana, Uttar Pradesh, Bihar',
    majorCrops: 'Wheat, Basmati Paddy, Sugarcane, Mustard',
    riskLevel: 'Moderate (Heatwave & Water Table)',
    activePolicies: '42,500+',
    claimSettlementAvg: '14 Days',
    accent: '#2e5c32',
  },
  {
    id: 'east',
    name: 'Eastern Deltaic & Coastal Zone',
    states: 'Odisha, West Bengal, Assam, Andhra Pradesh',
    majorCrops: 'Deepwater Paddy, Jute, Pulses, Tea',
    riskLevel: 'High (Cyclones & Inundation)',
    activePolicies: '38,200+',
    claimSettlementAvg: '11 Days',
    accent: '#152d19',
  },
  {
    id: 'west',
    name: 'Western Arid & Black Cotton Tract',
    states: 'Maharashtra, Gujarat, Madhya Pradesh, Rajasthan',
    majorCrops: 'Cotton, Soybean, Groundnut, Bajra',
    riskLevel: 'Elevated (Dry Spells & Pest Stress)',
    activePolicies: '29,400+',
    claimSettlementAvg: '16 Days',
    accent: '#c49a3f',
  },
  {
    id: 'south',
    name: 'Deccan & Southern Peninsular',
    states: 'Karnataka, Telangana, Tamil Nadu',
    majorCrops: 'Millets, Chillies, Maize, Oilseeds',
    riskLevel: 'Moderate (Monsoon Variability)',
    activePolicies: '18,900+',
    claimSettlementAvg: '13 Days',
    accent: '#537e37',
  },
];

// ── 3D Crop Explorer ────────────────────────────────────────────
function CropCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !window.THREE) return;

    const THREE = window.THREE;
    const width = container.clientWidth || 400;
    const height = container.clientHeight || 280;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 2.2, 5.5);
    camera.lookAt(0, 0.9, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xfff7e6, 1.2));
    const dir = new THREE.DirectionalLight(0xffeedd, 1.5);
    dir.position.set(4, 7, 3);
    scene.add(dir);
    const rim = new THREE.DirectionalLight(0x76b852, 0.8);
    rim.position.set(-4, 3, -3);
    scene.add(rim);

    // Plant group
    const plant = new THREE.Group();
    const baseMat = new THREE.MeshStandardMaterial({ color: 0xdfecda, roughness: 0.5 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 0.25, 32), baseMat);
    base.position.y = -0.12;
    plant.add(base);

    const soilMat = new THREE.MeshStandardMaterial({ color: 0x5b704c, roughness: 0.9 });
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.52, 0.05, 32), soilMat);
    soil.position.y = 0.03;
    plant.add(soil);

    const leafMat = new THREE.MeshStandardMaterial({ color: 0x569638, roughness: 0.4, side: THREE.DoubleSide });
    const grainMat = new THREE.MeshStandardMaterial({ color: 0xe0ad36, roughness: 0.3 });

    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2 + Math.random() * 0.2;
      const r = 0.12 + Math.random() * 0.25;
      const sx = Math.cos(ang) * r, sz = Math.sin(ang) * r;
      const h = 1.6 + Math.random() * 0.7;
      const lx = Math.cos(ang) * (0.3 + Math.random() * 0.4);
      const lz = Math.sin(ang) * (0.3 + Math.random() * 0.4);

      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx, 0, sz),
        new THREE.Vector3(sx * 1.5, h * 0.5, sz * 1.5),
        new THREE.Vector3(sx + lx, h * 0.85, sz + lz),
        new THREE.Vector3(sx + lx * 1.3, h, sz + lz * 1.3),
      ]);
      plant.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.022, 6, false), leafMat));

      const lc = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx, h * 0.35, sz),
        new THREE.Vector3(sx + lx * 1.8, h * 0.55, sz + lz * 1.8),
        new THREE.Vector3(sx + lx * 2.6, h * 0.35, sz + lz * 2.6),
      ]);
      const leaf = new THREE.Mesh(new THREE.TubeGeometry(lc, 12, 0.038, 4, false), leafMat);
      leaf.scale.set(1, 0.3, 1);
      plant.add(leaf);

      const tip = curve.getPoint(1);
      for (let g = 0; g < 7; g++) {
        const gg = new THREE.SphereGeometry(0.042, 7, 7);
        gg.scale(1, 1.8, 0.8);
        const grain = new THREE.Mesh(gg, grainMat);
        grain.position.set(tip.x + (Math.random() - 0.5) * 0.12, tip.y - (g / 7) * 0.35, tip.z + (Math.random() - 0.5) * 0.12);
        grain.rotation.x = Math.PI / 4 + Math.random() * 0.5;
        plant.add(grain);
      }
    }
    scene.add(plant);

    // Interaction
    let dragging = false, prevX = 0;
    const onDown = (x) => { dragging = true; prevX = x; };
    const onUp = () => { dragging = false; };
    const onMove = (x) => { if (!dragging) return; plant.rotation.y += (x - prevX) * 0.012; prevX = x; };
    container.addEventListener('mousedown', e => onDown(e.clientX));
    window.addEventListener('mouseup', onUp);
    window.addEventListener('mousemove', e => onMove(e.clientX));
    container.addEventListener('touchstart', e => e.touches.length === 1 && onDown(e.touches[0].clientX));
    window.addEventListener('touchend', onUp);
    window.addEventListener('touchmove', e => e.touches.length === 1 && onMove(e.touches[0].clientX));

    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!dragging) plant.rotation.y += 0.004;
      plant.rotation.z = Math.sin(t * 1.5) * 0.02;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = container.clientWidth, h2 = container.clientHeight;
      camera.aspect = w / h2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h2);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('mousemove', e => onMove(e.clientX));
      window.removeEventListener('touchend', onUp);
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="landing-3d-canvas" />;
}

// ── Main Landing Page ───────────────────────────────────────────
export default function Home() {
  const { lang, setLanguage } = useLanguage();
  const [selectedCrop, setSelectedCrop] = useState('Paddy');
  const [selectedZoneId, setSelectedZoneId] = useState('north');
  const [mapZoom, setMapZoom] = useState(1);
  const [mapView, setMapView] = useState('Crop Type');
  const [activePin, setActivePin] = useState('Indo-Gangetic Basin (Paddy / Wheat)');

  const currentCrop = cropCatalog[selectedCrop] || cropCatalog.Paddy;
  const currentZone = agroZones.find(z => z.id === selectedZoneId) || agroZones[0];

  return (
    <div className="landing-page">
      {/* ── HEADER ────────────────────────────── */}
      <header className="landing-header">
        <div className="landing-container landing-header__inner">
          <div className="landing-header__brand">
            <DhaanLogo size={36} />
            <div>
              <span className="landing-header__name">DHAAN</span>
              <span className="landing-header__tagline">Secure Harvests <span style={{ color: 'var(--color-text-muted)' }}>|</span> Stronger Tomorrows</span>
            </div>
          </div>
          <nav className="landing-header__nav">
            <a href="#home" className="landing-header__nav-active">Home</a>
            <a href="#insurance">Insurance Schemes</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#farming-map">Farming Map</a>
            <a href="#stakeholders">Stakeholders</a>
            <a href="#features">Features</a>
            <a href="#impact">Impact</a>
            <a href="#crops-3d">3D Crops</a>
          </nav>
          <div className="landing-header__actions">
            <div className="landing-lang-switch">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: lang === 'en' ? '800' : '500',
                  color: lang === 'en' ? 'var(--primary-900)' : 'var(--text-muted)',
                  padding: '2px 4px',
                }}
              >
                EN
              </button>
              <span className="landing-lang-switch__sep">|</span>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: lang === 'hi' ? '800' : '500',
                  color: lang === 'hi' ? 'var(--primary-900)' : 'var(--text-muted)',
                  padding: '2px 4px',
                }}
              >
                हिन्दी
              </button>
            </div>
            <Link to="/roles" className="landing-btn landing-btn--outline landing-btn--sm" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, borderColor: 'var(--color-brand)' }}>
              <Icon name="users" size={15} />
              <span>Select Profile</span>
            </Link>
            <Link to="/login" className="landing-btn landing-btn--primary landing-btn--sm">
              <Icon name="user" size={16} />
              <span>Login</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT ──────────────────────── */}
      <main className="landing-container landing-main">

        {/* ── HERO ────────────────────────────── */}
        <section className="landing-card landing-hero" id="home">
          <div className="landing-hero__grid">
            <div className="landing-hero__text">
              <span className="landing-hero__quote">" Healthy Farms Happier Lives "</span>
              <h1 className="landing-hero__heading">
                From Fields to a<br /><span>Safer Tomorrow</span>
              </h1>
              <p className="landing-hero__desc">
                AI-powered crop monitoring and insurance intelligence for stronger farmers, transparent claims and a resilient India.
              </p>
              <div className="landing-hero__ctas">
                <Link to="/roles" className="landing-btn landing-btn--primary">
                  <span>Get Started (Select Profile)</span>
                  <Icon name="arrowRight" size={16} />
                </Link>
                <Link to="/login" className="landing-btn landing-btn--outline">
                  <span>Login Portal</span>
                </Link>
                <button className="landing-btn landing-btn--outline">
                  <div className="landing-play-icon">
                    <Icon name="play" size={12} />
                  </div>
                  <span>Watch Our Story</span>
                </button>
              </div>
              <div className="landing-hero__badges">
                {[
                  { icon: 'sprout', text: 'Monitor Crops\nin Real-Time' },
                  { icon: 'shieldCheck', text: 'Faster & Fairer\nInsurance Claims' },
                  { icon: 'barChart', text: 'Data-Driven\nRural Prosperity' },
                ].map((b, i) => (
                  <div key={i} className="landing-hero__badge">
                    <div className="landing-hero__badge-icon"><Icon name={b.icon} size={16} /></div>
                    <span>{b.text}</span>
                  </div>
                ))}
              </div>
              <div className="landing-hero__powered">
                <span className="landing-hero__powered-line" />
                <span>Powered by AI · Rooted in Farmers</span>
              </div>
            </div>
            <div className="landing-hero__visual">
              <div className="landing-hero__image-wrap">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcEe5_9d-qHrv7a_aRGUwzRoiKHNXmgiDUUkL_1QIfDtpKrw6vQ2PK4ZLlNkGHfPrXQVhZ6Cou_ftl3KisezIR3VUW57QJ6SOk87weQeng6bp93kiXALWyE9ZWaoHgUHTCGFudowqcUMrpqXjfFH6HCV3Bz5ilHEwqedZiJV2ucOWXPmpXrDAWXQSxZuCsFCohyWarN8nghInRdUT-rd6jwvoX9RfYc_o5yj6m3_oC7PDtbaUDJHFyA" alt="Indian farmer holding golden harvest" loading="lazy" />
                <div className="landing-hero__drone-badge">
                  <Icon name="crosshair" size={14} className="landing-pulse" />
                  <span>Drone Survey Active</span>
                </div>
              </div>
              <div className="landing-hero__telemetry">
                <div className="landing-telemetry__row landing-telemetry__row--border">
                  <div className="landing-telemetry__icon"><Icon name="wheat" size={16} /></div>
                  <div><div className="landing-telemetry__label">Crop Detected</div><div className="landing-telemetry__value">{currentCrop.name}</div></div>
                  <span className="landing-telemetry__dot" />
                </div>
                <div className="landing-telemetry__row landing-telemetry__row--border">
                  <div className="landing-telemetry__icon"><Icon name="flower" size={16} /></div>
                  <div><div className="landing-telemetry__label">Growth Stage</div><div className="landing-telemetry__value">{currentCrop.stage}</div></div>
                </div>
                <div className="landing-telemetry__health landing-telemetry__row--border">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon name="shieldCheck" size={14} /> <strong>Crop Health</strong></span>
                    <strong style={{ color: 'var(--color-accent-blue)' }}>92%</strong>
                  </div>
                  <div className="landing-telemetry__bar"><div className="landing-telemetry__bar-fill" style={{ width: '92%' }} /></div>
                </div>
                <div className="landing-telemetry__checks">
                  <span><Icon name="checkCircle" size={14} /> Location Verified</span>
                  <span><Icon name="checkCircle" size={14} /> Weather Normal</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SCHEMES + HOW IT WORKS ─────────── */}
        <div className="landing-dual-grid">
          <article className="landing-card" id="insurance">
            <div className="landing-card__header">
              <div className="landing-card__icon-title">
                <div className="landing-card__icon" style={{ background: '#ecf0e8', color: '#152d19' }}><Icon name="landmark" size={20} /></div>
                <div><h2>Insurance Schemes</h2><p>Explore government and partner schemes.</p></div>
              </div>
            </div>
            <div className="landing-schemes-grid">
              {schemes.map((s, i) => (
                <div key={i} className="landing-scheme-card">
                  <div className="landing-scheme-card__icon" style={{ background: s.bg, color: s.color }}><Icon name={s.icon} size={20} /></div>
                  <div className="landing-scheme-card__tag">{s.title}</div>
                  <h3>{s.subtitle}</h3>
                  <p>{s.desc}</p>
                  <div className="landing-scheme-card__arrow"><Icon name="chevronRight" size={16} /></div>
                </div>
              ))}
            </div>
          </article>

          <article className="landing-card" id="how-it-works">
            <div className="landing-card__header">
              <div className="landing-card__icon-title">
                <div className="landing-card__icon" style={{ background: '#152d19', color: '#fff' }}><Icon name="play" size={20} /></div>
                <div><h2>How DHAAN Works</h2><p>Autonomous evidence pipeline from paddock to payout.</p></div>
              </div>
            </div>
            <div className="landing-how-grid">
              <div className="landing-video-thumb">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_tuyY-SjV7pEhUdX8w0mJ4SYkaMeZatxmpbH2L_frhXFTudyVC6_PYvD3L1L4fQZWL8nx5mZinMH7MeJjyIXI0w5ehPX9ZCyPIloi0-8z8UxwgvzgUyclzjy7apK84xJMno4d0NvUXOAUzWOxeT329E7R513gBt7fNId08suIqAKgwjNeLXvCS31ovsv9Rq1_GCPO7aMwOuuaqC6S6ayY2I9iL7bfayOIDR9ppTCwEt5u51nHpyPsYQ" alt="Agricultural landscape" loading="lazy" />
                <div className="landing-video-thumb__overlay">
                  <div className="landing-video-thumb__play"><Icon name="play" size={20} /></div>
                  <div className="landing-video-thumb__title">DHAAN</div>
                  <div className="landing-video-thumb__sub">IN 2 MINUTES</div>
                </div>
                <span className="landing-video-thumb__duration">02:15</span>
              </div>
              <div className="landing-steps-list">
                {steps.map((s, i) => (
                  <div key={i} className="landing-step-item">
                    <div className="landing-step-item__icon"><Icon name={s.icon} size={16} /></div>
                    <div><h4>{s.title}</h4><p>{s.desc}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* ── MAP & STAKEHOLDERS (DUAL GRID) ── */}
        <section className="landing-dual-grid" id="farming-map">
          {/* Card 3: Farming Map & Crop Insights */}
          <article className="landing-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              {/* Header */}
              <div className="landing-card__header">
                <div className="landing-card__icon-title">
                  <div className="landing-card__icon" style={{ background: '#ecf0e8', color: '#152d19' }}>
                    <Icon name="mapPin" size={20} />
                  </div>
                  <div>
                    <h2>Farming Map &amp; Crop Insights</h2>
                    <p>Explore crop patterns across India</p>
                  </div>
                </div>
              </div>

              {/* Map Simulation Container */}
              <div
                style={{
                  position: 'relative',
                  backgroundColor: '#e9f2fb',
                  borderRadius: 16,
                  border: '1px solid #d0e1f4',
                  overflow: 'hidden',
                  height: 310,
                  display: 'flex',
                  marginTop: 12,
                }}
              >
                {/* Map Vector Representation (58% width) */}
                <div
                  style={{
                    position: 'relative',
                    width: '58%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 8,
                    overflow: 'hidden',
                  }}
                >
                  <svg
                    viewBox="0 0 300 340"
                    style={{
                      width: '100%',
                      height: '100%',
                      filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.12))',
                      transform: `scale(${mapZoom})`,
                      transition: 'transform 0.3s ease',
                    }}
                  >
                    {/* India Outline Path (Stylized Geometric) */}
                    <path
                      d="M140 20 L160 30 L180 50 L195 70 L215 85 L210 110 L235 125 L230 145 L200 150 L195 180 L180 200 L160 250 L145 285 L140 310 L135 285 L120 250 L95 210 L85 180 L70 160 L60 140 L75 110 L105 85 L125 50 Z"
                      fill="#cadcb6"
                      stroke="#9bbd7b"
                      strokeWidth="2"
                    />
                    {/* Regional Agro Zones */}
                    <path d="M110 90 Q 140 100 170 85 Q 160 130 120 120 Z" fill="#69a347" opacity="0.88" />
                    <path d="M100 130 Q 150 140 180 135 Q 160 190 120 180 Z" fill="#e0b14c" opacity="0.88" />
                    <path d="M120 190 Q 160 195 155 240 Q 130 250 120 210 Z" fill="#7fa655" opacity="0.88" />

                    {/* Interactive Region Location Markers */}
                    <g
                      style={{ cursor: 'pointer' }}
                      transform="translate(130, 95)"
                      onClick={() => {
                        setActivePin('Indo-Gangetic Basin (Paddy / Wheat)');
                        setSelectedZoneId('north');
                      }}
                    >
                      <circle cx="0" cy="0" r={activePin.includes('Indo-Gangetic') ? 9 : 7} fill="#18381c" />
                      <circle cx="0" cy="0" r="3" fill="#ffffff" />
                    </g>
                    <g
                      style={{ cursor: 'pointer' }}
                      transform="translate(155, 125)"
                      onClick={() => {
                        setActivePin('Eastern Deltaic (Paddy / Jute)');
                        setSelectedZoneId('east');
                      }}
                    >
                      <circle cx="0" cy="0" r={activePin.includes('Eastern') ? 9 : 7} fill="#18381c" />
                      <circle cx="0" cy="0" r="3" fill="#ffffff" />
                    </g>
                    <g
                      style={{ cursor: 'pointer' }}
                      transform="translate(115, 175)"
                      onClick={() => {
                        setActivePin('Deccan & Western Belt (Cotton / Millets)');
                        setSelectedZoneId('west');
                      }}
                    >
                      <circle cx="0" cy="0" r={activePin.includes('Deccan') ? 9 : 7} fill="#18381c" />
                      <circle cx="0" cy="0" r="3" fill="#ffffff" />
                    </g>
                  </svg>

                  {/* Zoom Controls */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 10,
                      left: 10,
                      display: 'flex',
                      flexDirection: 'column',
                      backgroundColor: '#ffffff',
                      borderRadius: 8,
                      boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
                      border: '1px solid #e2e8f0',
                      overflow: 'hidden',
                      zIndex: 5,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setMapZoom(prev => Math.min(prev + 0.15, 1.6))}
                      style={{
                        width: 28,
                        height: 28,
                        border: 'none',
                        background: 'transparent',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        fontSize: 16,
                        color: 'var(--color-primary-container)',
                      }}
                    >
                      +
                    </button>
                    <div style={{ height: 1, backgroundColor: '#e2e8f0' }} />
                    <button
                      type="button"
                      onClick={() => setMapZoom(prev => Math.max(prev - 0.15, 0.85))}
                      style={{
                        width: 28,
                        height: 28,
                        border: 'none',
                        background: 'transparent',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        fontSize: 16,
                        color: 'var(--color-primary-container)',
                      }}
                    >
                      −
                    </button>
                  </div>

                  {/* Bottom overlay badge */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 8,
                      left: 8,
                      backgroundColor: 'rgba(255, 255, 255, 0.92)',
                      backdropFilter: 'blur(6px)',
                      borderRadius: 6,
                      padding: '3px 8px',
                      fontSize: 10,
                      fontWeight: 600,
                      color: 'var(--color-primary-container)',
                      border: '1px solid rgba(226, 232, 240, 0.8)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      maxWidth: '90%',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    <Icon name="sprout" size={12} />
                    <span>{activePin}</span>
                  </div>
                </div>

                {/* Map Overlay Filter & Legend Details (42% width) */}
                <div
                  style={{
                    width: '42%',
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(8px)',
                    borderLeft: '1px solid #e2e8f0',
                    padding: '12px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    fontSize: 11,
                  }}
                >
                  <div>
                    <label style={{ fontSize: 9, textTransform: 'uppercase', fontWeight: 800, color: '#94a3b8', display: 'block', marginBottom: 4 }}>
                      Select View
                    </label>
                    <select
                      value={mapView}
                      onChange={(e) => setMapView(e.target.value)}
                      style={{
                        width: '100%',
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '4px 6px',
                        borderRadius: 6,
                        border: '1px solid #cbd5e1',
                        backgroundColor: '#f8fafc',
                        color: 'var(--color-primary-container)',
                        outline: 'none',
                        boxSizing: 'border-box',
                      }}
                    >
                      <option>Crop Type</option>
                      <option>Risk Index</option>
                      <option>Yield Forecast</option>
                    </select>

                    {/* Legend */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 8px', marginTop: 10, fontSize: 10, fontWeight: 600, color: '#334155' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#4f8a37', flexShrink: 0 }} />
                        <span>Paddy</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#e8a338', flexShrink: 0 }} />
                        <span>Wheat</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#f6cf45', flexShrink: 0 }} />
                        <span>Maize</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#4d82cb', flexShrink: 0 }} />
                        <span>Cotton</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#965ec9', flexShrink: 0 }} />
                        <span>Sugarcane</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#8c948e', flexShrink: 0 }} />
                        <span>Other</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary Metric */}
                  <div style={{ paddingTop: 8, borderTop: '1px solid #f1f5f9' }}>
                    <div style={{ fontSize: 9, fontWeight: 800, textTransform: 'uppercase', color: '#94a3b8' }}>
                      Total Farming Area (Sample)
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--color-primary-container)', lineHeight: 1.2 }}>
                      12.4 M ha
                    </div>
                    <div style={{ fontSize: 10, color: '#64748b', marginTop: 2 }}>
                      <strong style={{ color: 'var(--color-primary-container)' }}>Major:</strong> Paddy, Wheat, Cotton
                    </div>
                    <a
                      href="#zones"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 4,
                        width: '100%',
                        marginTop: 8,
                        backgroundColor: 'var(--color-primary-container)',
                        color: '#ffffff',
                        borderRadius: 6,
                        padding: '6px 8px',
                        fontWeight: 700,
                        fontSize: 10,
                        textDecoration: 'none',
                        boxSizing: 'border-box',
                      }}
                    >
                      <span>View Detailed Zones</span>
                      <Icon name="arrowRight" size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 4: Our Stakeholders */}
          <article className="landing-card" id="stakeholders" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="landing-card__header">
                <div className="landing-card__icon-title">
                  <div className="landing-card__icon" style={{ background: '#ecf0e8', color: '#152d19' }}>
                    <Icon name="users" size={20} />
                  </div>
                  <div>
                    <h2>Our Stakeholders</h2>
                    <p>A unified platform for a stronger agricultural ecosystem.</p>
                  </div>
                </div>
              </div>
              <div className="landing-stakeholders-grid" style={{ marginTop: 12 }}>
                {stakeholders.map((s, i) => (
                  <div key={i} className="landing-stakeholder-card" style={{ background: s.bg, borderColor: s.border, padding: '12px' }}>
                    <div className="landing-stakeholder-card__icon"><Icon name={s.icon} size={16} /></div>
                    <h3 style={{ fontSize: 13, marginBottom: 2 }}>{s.title}</h3>
                    <p style={{ fontSize: 11 }}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </section>

        {/* ── AGRO-CLIMATIC COVERAGE ZONES (DETAILED SATELLITE RADAR) ─ */}
        <section className="landing-card" id="zones">
          <div className="landing-card__header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div className="landing-card__icon-title">
              <div className="landing-card__icon" style={{ background: '#ecf0e8', color: '#152d19' }}><Icon name="mapPin" size={20} /></div>
              <div>
                <h2>National Agro-Climatic Coverage</h2>
                <p>Real-time satellite surveillance &amp; localized claim settlement across India's premier farming belts.</p>
              </div>
            </div>
            <div className="landing-3d-tabs">
              {agroZones.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => setSelectedZoneId(zone.id)}
                  className={selectedZoneId === zone.id ? 'landing-3d-tab--active' : ''}
                >
                  {zone.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginTop: 12 }}>
            <div style={{ background: '#f8faf6', border: '1px solid var(--border-light)', borderRadius: 16, padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <span style={{ width: 12, height: 12, borderRadius: '50%', background: currentZone.accent }} />
                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--primary-900)', margin: 0 }}>
                  {currentZone.name}
                </h3>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>
                <strong>Covered States:</strong> {currentZone.states}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12 }}>
                <div style={{ background: '#fff', padding: 10, borderRadius: 10, border: '1px solid var(--border-light)' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: 11, display: 'block' }}>Active Policies</span>
                  <strong style={{ fontSize: 14, color: 'var(--primary-900)' }}>{currentZone.activePolicies}</strong>
                </div>
                <div style={{ background: '#fff', padding: 10, borderRadius: 10, border: '1px solid var(--border-light)' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: 11, display: 'block' }}>Avg. Settlement</span>
                  <strong style={{ fontSize: 14, color: 'var(--primary-600)' }}>{currentZone.claimSettlementAvg}</strong>
                </div>
              </div>
              <div style={{ marginTop: 14, fontSize: 12, color: 'var(--text-secondary)' }}>
                <strong>Key Commodities:</strong> {currentZone.majorCrops}
              </div>
              <div style={{ marginTop: 8, fontSize: 12, color: 'var(--warning)', fontWeight: 600 }}>
                <strong>Monitored Hazard:</strong> {currentZone.riskLevel}
              </div>
            </div>

            <div style={{ background: '#152d19', borderRadius: 16, padding: 24, color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#a0d39e', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  <Icon name="satellite" size={16} />
                  <span>Sentinel-2 Multispectral Sync</span>
                </div>
                <h4 style={{ fontSize: 18, fontFamily: 'Newsreader, serif', fontWeight: 600, marginTop: 8, color: '#fff' }}>
                  Autonomous NDVI &amp; Moisture Telemetry
                </h4>
                <p style={{ fontSize: 12.5, color: '#cdeacc', lineHeight: 1.6, marginTop: 8 }}>
                  Our neural ensemble ingests optical, radar, and ground weather station telemetry every 5 days to compute loss indices down to 10-meter paddock precision.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 16, marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(160, 211, 158, 0.2)' }}>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#eaf49e' }}>10 m²</div>
                  <div style={{ fontSize: 11, color: '#cdeacc' }}>Pixel Resolution</div>
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#eaf49e' }}>5 Days</div>
                  <div style={{ fontSize: 11, color: '#cdeacc' }}>Revisit Cycle</div>
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#eaf49e' }}>99.2%</div>
                  <div style={{ fontSize: 11, color: '#cdeacc' }}>Uptime SLA</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FEATURES + IMPACT ──────────────── */}
        <div className="landing-dual-grid">
          <article className="landing-card" id="features">
            <div className="landing-card__header">
              <div className="landing-card__icon-title">
                <div className="landing-card__icon" style={{ background: '#ecf0e8', color: '#152d19' }}><Icon name="settings" size={20} /></div>
                <div><h2>Key Features</h2><p>Designed for farmers. Built for a stronger tomorrow.</p></div>
              </div>
            </div>
            <div className="landing-features-grid">
              {features.map((f, i) => (
                <div key={i} className="landing-feature-tile">
                  <div className="landing-feature-tile__icon" style={{ background: f.bg, color: f.color }}><Icon name={f.icon} size={16} /></div>
                  <span>{f.title}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="landing-card" id="impact">
            <div className="landing-card__header">
              <div className="landing-card__icon-title">
                <div className="landing-card__icon" style={{ background: '#ecf0e8', color: '#152d19' }}><Icon name="barChart" size={20} /></div>
                <div><h2>Real Results, Real Impact</h2><p>Measurable ground impact across pilot clusters.</p></div>
              </div>
            </div>
            <div className="landing-metrics-grid">
              {metrics.map((m, i) => (
                <div key={i} className="landing-metric-card" style={{ background: m.bg }}>
                  <div className="landing-metric-card__icon" style={{ color: m.color }}><Icon name={m.icon} size={20} /></div>
                  <div><div className="landing-metric-card__value">{m.value}</div><div className="landing-metric-card__label">{m.label}</div></div>
                </div>
              ))}
            </div>
          </article>
        </div>

        {/* ── 3D CROP EXPLORER ────────────────── */}
        <section className="landing-card landing-3d-section" id="crops-3d">
          <div className="landing-card__header landing-3d-section__header">
            <div className="landing-card__icon-title">
              <div className="landing-card__icon" style={{ background: '#152d19', color: '#fff' }}><Icon name="sprout" size={20} /></div>
              <div><h2>Explore Crops in 3D</h2><p>Interact with common crops and learn about their growth stages.</p></div>
            </div>
            <div className="landing-3d-tabs">
              {Object.keys(cropCatalog).map((cropKey) => (
                <button
                  key={cropKey}
                  type="button"
                  onClick={() => setSelectedCrop(cropKey)}
                  className={selectedCrop === cropKey ? 'landing-3d-tab--active' : ''}
                >
                  {cropCatalog[cropKey].name}
                </button>
              ))}
            </div>
          </div>
          <div className="landing-3d-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            <div className="landing-3d-stage">
              <div className="landing-3d-stage__badge">
                <span className="landing-3d-dot" />
                {currentCrop.stage}
              </div>
              <CropCanvas />
              <div className="landing-3d-hint"><Icon name="crosshair" size={14} /> Drag to rotate 3D {currentCrop.name.toLowerCase()} plant</div>
            </div>
            <div className="landing-3d-details">
              <div className="landing-3d-details__header">
                <Icon name="sprout" size={16} />
                <div>
                  <h3>{currentCrop.name} ({currentCrop.hindiName})</h3>
                  <p className="landing-3d-latin"><em>{currentCrop.latin}</em></p>
                </div>
              </div>
              <div className="landing-3d-info-cards">
                <div className="landing-3d-info"><Icon name="calendar" size={14} /><div><span>Season</span><strong>{currentCrop.season}</strong></div></div>
                <div className="landing-3d-info"><Icon name="barChart" size={14} /><div><span>Avg. Yield</span><strong>{currentCrop.yield}</strong></div></div>
                <div className="landing-3d-info"><Icon name="cloudRain" size={14} /><div><span>Water Need</span><strong>{currentCrop.waterRequirement}</strong></div></div>
                <div className="landing-3d-info"><Icon name="alertTriangle" size={14} style={{ color: '#c49a3f' }} /><div><span>Key Risks</span><strong>{currentCrop.risks}</strong></div></div>
              </div>
              <Link to="/login" className="landing-btn landing-btn--primary landing-btn--full">
                <span>View {currentCrop.name} Insurance Schemes</span>
                <Icon name="arrowRight" size={14} />
              </Link>
            </div>

            {/* Right: Artistic Quotation & Rural Illustration Card */}
            <div
              style={{
                background: 'linear-gradient(180deg, #f2f7ef 0%, #e4ede0 100%)',
                borderRadius: 20,
                padding: '20px 16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: '1px solid #d5e5cf',
                textAlign: 'center',
                minHeight: 280,
              }}
            >
              <div style={{ paddingTop: 8 }}>
                <div style={{ width: 32, height: 32, margin: '0 auto 8px', color: 'var(--color-brand)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="sprout" size={24} />
                </div>
                <p
                  style={{
                    fontFamily: 'Newsreader, serif',
                    fontStyle: 'italic',
                    fontSize: 15,
                    color: '#1a2a1c',
                    lineHeight: 1.5,
                    margin: 0,
                    padding: '0 8px',
                  }}
                >
                  “Technology in every field. Trust in every harvest.”
                </p>
              </div>

              {/* Etched style landscape artwork */}
              <div style={{ width: '100%', marginTop: 16, paddingTop: 12, borderTop: '1px solid rgba(160, 211, 158, 0.4)' }}>
                <svg viewBox="0 0 200 130" style={{ width: '100%', opacity: 0.85 }}>
                  <path d="M0 80 Q 50 60 100 75 T 200 65 L 200 130 L 0 130 Z" fill="#c3dbb6" />
                  <path d="M0 95 Q 60 85 120 100 T 200 90 L 200 130 L 0 130 Z" fill="#9dbf8b" />
                  <path d="M20 98 Q 70 90 130 102" fill="none" stroke="#ffffff" strokeWidth="1.2" />
                  <path d="M40 108 Q 90 100 160 112" fill="none" stroke="#ffffff" strokeWidth="1.2" />
                  <polygon fill="#755239" points="140,78 152,68 164,78" />
                  <rect x="143" y="78" width="18" height="12" fill="#d9c5b2" />
                  <rect x="149" y="83" width="6" height="7" fill="#523924" />
                </svg>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ────────────────────────────── */}
      <footer className="landing-footer">
        <div className="landing-container">
          <div className="landing-footer__top">
            <div className="landing-footer__brand">
              <DhaanLogo size={36} className="landing-footer__logo-svg" />
              <div><span className="landing-footer__name">DHAAN</span><span className="landing-footer__sub">Secure Harvests, Stronger Tomorrows</span></div>
            </div>
            <nav className="landing-footer__nav">
              <a href="#home">Home</a><span>•</span>
              <a href="#insurance">Insurance Schemes</a><span>•</span>
              <a href="#features">Features</a><span>•</span>
              <a href="#stakeholders">Stakeholders</a><span>•</span>
              <a href="#impact">Contact</a>
            </nav>
            <div className="landing-footer__social">
              <div className="landing-footer__icons">
                <a href="#"><Icon name="linkedin" size={16} /></a>
                <a href="#"><Icon name="youtube" size={16} /></a>
                <a href="#"><Icon name="twitter" size={16} /></a>
              </div>
              <div className="landing-footer__pmfby">
                <div className="landing-footer__pmfby-icon"><Icon name="wheat" size={16} /></div>
                <div><strong>A PMFBY-compatible Initiative</strong><span>For a Resilient Rural India</span></div>
              </div>
            </div>
          </div>
          <div className="landing-footer__bottom">
            <p>© 2025 DHAAN AgriTech Platform. All rights reserved.</p>
            <div className="landing-footer__links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
