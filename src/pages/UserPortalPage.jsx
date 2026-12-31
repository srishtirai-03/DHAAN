import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  MapPin,
  Sparkles,
  CloudSun,
  ShieldCheck,
  FileText,
  AlertTriangle,
  GraduationCap,
  Plus,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Upload,
  Satellite,
  RefreshCw,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import PortalLayout from '../layouts/PortalLayout';
import FarmLocationsMap from '../components/FarmLocationsMap';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import {
  LiquidHeartButton,
  PortalSkeletonGrid,
  ProgressButton,
  SkeletonHandoff,
  VelocityTiltCard,
} from '../components/MotionPrimitives';
import { FarmerPictogram, VoiceSpeakButton } from '../components/VisualAssist';

const STATUS_BADGE = {
  Approved: 'bg-[#FFFFFF] text-[#204B37] border-[#204B37]/30',
  Verified: 'bg-[#FFFFFF] text-[#204B37] border-[#204B37]/30',
  Active: 'bg-[#FFFFFF] text-[#204B37] border-[#204B37]/30',
  Resolved: 'bg-[#FFFFFF] text-[#204B37] border-[#204B37]/30',
  'Under Review': 'bg-[#FFFFFF] text-[#204B37] border-[#C9D8C7]',
  Applied: 'bg-[#FFFFFF] text-[#204B37] border-[#C9D8C7]',
  Submitted: 'bg-[#FFFFFF] text-[#204B37] border-[#C9D8C7]',
  Open: 'bg-[#FFFFFF] text-[#204B37] border-[#C9D8C7]',
  'Pending Verification': 'bg-[#FFFFFF] text-[#204B37] border-[#C9D8C7]',
  'Pending Documents': 'bg-[#F3E7EA] text-[#5E2135] border-[#792E46]/40',
  Rejected: 'bg-[#F3E7EA] text-[#5E2135] border-[#792E46]/40',
  'Discrepancy Flagged': 'bg-[#F3E7EA] text-[#5E2135] border-[#792E46]/40',
};

function Badge({ status }) {
  return (
    <span className={`inline-flex rounded-sm border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE[status] || 'bg-white text-[#204B37]/70 border-[#C9D8C7]'}`}>
      {status}
    </span>
  );
}

export default function UserPortalPage() {
  const { user, profile, apiFetch, refreshSession } = useAuth();
  const { isFavorite, toggleFavorite } = usePortal();
  const [section, setSection] = useState('dashboard');
  const [verifyBusy, setVerifyBusy] = useState(false);
  const [verifyDone, setVerifyDone] = useState(false);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  // Selected farm for Intelligence / Weather / Hybrid Verification
  const [selectedFarmId, setSelectedFarmId] = useState('');
  const [intel, setIntel] = useState(null);
  const [intelLoading, setIntelLoading] = useState(false);

  // Vision Upload
  const [visionTask, setVisionTask] = useState('crop_identification');
  const [visionBusy, setVisionBusy] = useState(false);
  const [visionResult, setVisionResult] = useState(null);

  // Insurance Recommender
  const [schemes, setSchemes] = useState([]);
  const [recForm, setRecForm] = useState({
    state: user?.state || 'Madhya Pradesh',
    district: user?.district || 'Indore',
    crop: 'Wheat',
    season: 'Rabi',
    areaHa: '2.0',
    farmerCategory: user?.role === 'renter_farmer' ? 'Renter Farmer' : 'Owner Farmer',
  });
  const [recs, setRecs] = useState([]);

  // Forms
  const [farmForm, setFarmForm] = useState({
    name: '',
    parcelId: '',
    state: user?.state || 'Madhya Pradesh',
    district: user?.district || '',
    village: user?.village || '',
    areaHa: '',
    lat: '22.86',
    lng: '75.94',
    crop: 'Wheat',
    season: 'Rabi',
    sowingDate: new Date().toISOString().slice(0, 10),
    documentName: '',
  });
  const [appForm, setAppForm] = useState({ farmId: '', schemeCode: 'PMFBY', documentName: '' });
  const [claimForm, setClaimForm] = useState({ policyId: '', cause: 'Hailstorm', lossDate: '', description: '', documentName: '' });
  const [grvForm, setGrvForm] = useState({ category: 'General Query', subject: '', description: '' });
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    state: user?.state || '',
    district: user?.district || '',
    village: user?.village || '',
    bankName: profile?.bankName || '',
    ifsc: profile?.ifsc || '',
    address: profile?.address || '',
  });

  const flash = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback({ type: '', text: '' }), 5500);
  };

  const loadDashboard = useCallback(async () => {
    try {
      const [dash, sch] = await Promise.all([apiFetch('/api/user/dashboard'), apiFetch('/api/schemes')]);
      setData(dash);
      setSchemes(sch.schemes || []);
      if (!selectedFarmId && dash.farms?.length) {
        setSelectedFarmId(dash.farms[0].id);
        setAppForm((p) => ({ ...p, farmId: p.farmId || dash.farms[0].id }));
      }
      if (dash.policies?.length) {
        setClaimForm((p) => ({ ...p, policyId: p.policyId || dash.policies[0].id }));
      }
    } catch (err) {
      flash('error', err.message);
    } finally {
      setLoading(false);
    }
  }, [apiFetch, selectedFarmId]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const loadFarmIntelligence = useCallback(
    async (farmId) => {
      if (!farmId) return;
      setIntelLoading(true);
      try {
        const res = await apiFetch(`/api/intelligence/farm/${farmId}`);
        setIntel(res);
      } catch (err) {
        flash('error', err.message);
      } finally {
        setIntelLoading(false);
      }
    },
    [apiFetch]
  );

  useEffect(() => {
    if (selectedFarmId && (section === 'intelligence' || section === 'weather' || section === 'dashboard')) {
      loadFarmIntelligence(selectedFarmId);
    }
  }, [selectedFarmId, section, loadFarmIntelligence]);

  const navItems = [
    { key: 'dashboard', label: 'Farmer Dashboard', icon: LayoutDashboard },
    { key: 'profile', label: 'Profile & KYC', icon: User },
    { key: 'farms', label: 'Farms & Land Parcels', icon: MapPin, badge: data?.farms?.length || 0 },
    { key: 'intelligence', label: 'AI Crop Intelligence', icon: Sparkles },
    { key: 'weather', label: 'Weather & Satellite', icon: CloudSun },
    { key: 'insurance', label: 'Insurance & Schemes', icon: ShieldCheck },
    { key: 'claims', label: 'Applications & Claims', icon: FileText, badge: data?.summary?.pendingClaims || 0 },
    { key: 'grievances', label: 'Grievances', icon: AlertTriangle },
  ];

  const handleAddFarm = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/api/farms', { method: 'POST', body: JSON.stringify(farmForm) });
      flash(
        res.duplicateFlagged ? 'warning' : 'success',
        res.duplicateFlagged
          ? `Farm registered, and duplicate parcel ID "${res.farm.parcelId}" automatically flagged a Discrepancy Ticket in Admin & Fraud Lead in DHAAN GOV.`
          : `Farm "${res.farm.name}" registered successfully.`
      );
      setFarmForm((p) => ({ ...p, name: '', parcelId: '', areaHa: '', documentName: '' }));
      await loadDashboard();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !selectedFarmId) return;
    setVisionBusy(true);
    setVisionResult(null);
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const res = await apiFetch('/api/intelligence/analyze-image', {
          method: 'POST',
          body: JSON.stringify({
            farmId: selectedFarmId,
            taskType: visionTask,
            imageBase64: reader.result,
            mimeType: file.type,
          }),
        });
        setVisionResult(res);
        flash(
          res.discrepancyCreated ? 'warning' : 'success',
          res.discrepancyCreated
            ? `Crop mismatch detected! Ticket ${res.discrepancyCreated.id} automatically sent to Admin Portal.`
            : res.vision.configured
            ? 'AI analysis saved to farm record.'
            : 'Photograph logged. Add GEMINI_API_KEY in .env for live vision predictions.'
        );
        loadFarmIntelligence(selectedFarmId);
      } catch (err) {
        flash('error', err.message);
      } finally {
        setVisionBusy(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRunHybridVerify = async () => {
    if (!selectedFarmId) return;
    setVerifyBusy(true);
    setVerifyDone(false);
    try {
      const res = await apiFetch('/api/intelligence/verify', {
        method: 'POST',
        body: JSON.stringify({ farmId: selectedFarmId }),
      });
      flash(
        res.report.discrepancyCount > 0 ? 'warning' : 'success',
        `Hybrid Verification Report ${res.report.id}: ${res.report.confidenceLabel}.`
      );
      setVerifyDone(true);
      setTimeout(() => setVerifyDone(false), 1800);
      await loadDashboard();
      await loadFarmIntelligence(selectedFarmId);
    } catch (err) {
      flash('error', err.message);
    } finally {
      setVerifyBusy(false);
    }
  };

  const handleRecommend = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/api/schemes/recommend', {
        method: 'POST',
        body: JSON.stringify(recForm),
      });
      setRecs(res.recommendations || []);
    } catch (err) {
      flash('error', err.message);
    }
  };

  const handleApplyInsurance = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/api/insurance/applications', {
        method: 'POST',
        body: JSON.stringify(appForm),
      });
      flash('success', `Application ${res.application.id} submitted and routed to Admin Portal for verification.`);
      await loadDashboard();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const handleSubmitClaim = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/api/claims', {
        method: 'POST',
        body: JSON.stringify(claimForm),
      });
      flash('success', `Claim ${res.claim.id} submitted and forwarded to Admin Claims desk.`);
      setClaimForm((p) => ({ ...p, lossDate: '', description: '', documentName: '' }));
      await loadDashboard();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const handleSubmitGrievance = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/api/grievances', { method: 'POST', body: JSON.stringify(grvForm) });
      flash('success', `Grievance ${res.grievance.id} registered.`);
      setGrvForm({ category: 'General Query', subject: '', description: '' });
      await loadDashboard();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/api/user/profile', { method: 'PUT', body: JSON.stringify(profileForm) });
      await refreshSession();
      flash('success', 'Profile updated securely.');
    } catch (err) {
      flash('error', err.message);
    }
  };

  const canModifyFarms = user?.role !== 'farm_assistant';

  return (
    <PortalLayout
      portalTitle="DHAAN User Portal"
      portalSubtitle="Agricultural Intelligence & Crop Insurance"
      navItems={navItems}
      activeKey={section}
      onSelect={setSection}
      notifications={data?.notifications || []}
    >
      {feedback.text && (
        <div
          role="status"
          className={`flex items-start gap-2.5 rounded-md border px-4 py-3 text-sm ${
            feedback.type === 'error'
              ? 'border-[#792E46]/40 bg-[#F3E7EA] text-[#5E2135]'
              : feedback.type === 'warning'
              ? 'border-[#B8CEB5] bg-[#FFFFFF] text-[#204B37]'
              : 'border-[#204B37]/40 bg-[#FFFFFF] text-[#204B37]'
          }`}
        >
          {feedback.type === 'error' ? <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" /> : <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />}
          <span>{feedback.text}</span>
        </div>
      )}

      <SkeletonHandoff loading={loading} skeleton={<PortalSkeletonGrid cards={8} />}>
        <>
          {/* 1. DASHBOARD */}
          {section === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Namaste, {user?.name}</h1>
                  <p className="text-sm text-[#204B37]/70">
                    {user?.role === 'farm_assistant'
                      ? 'Assigned farm monitoring workspace (restricted permissions).'
                      : 'Overview of your farms, crop intelligence, weather alerts, and insurance status.'}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <VoiceSpeakButton
                    textEn="Welcome to your Farmer Dashboard. Tap any large picture button below to register a farm, upload a crop photo for AI check, see live weather, find insurance schemes, or report a crop loss claim."
                    textHi="आपके किसान डैशबोर्ड में स्वागत है। खेत जोड़ने, फसल की फोटो जांचने, मौसम देखने, बीमा योजना चुनने या नुकसान का दावा करने के लिए नीचे दिए गए बड़े चित्र बटन दबाएं।"
                  />
                  <Link
                    to="/tutorials"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#204B37] bg-white px-3.5 py-2 text-xs font-semibold text-[#204B37] hover:bg-[#FFFFFF]"
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>Tutorials & Learning Centre</span>
                  </Link>
                </div>
              </div>

              {/* Farmer Quick-Jump Picture Cards */}
              <div className="rounded-md border border-[#C9D8C7] bg-[#FFFFFF] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#204B37]">Quick Farmer Actions (Tap Picture)</h2>
                  <span className="text-xs text-[#204B37]/70">Easy one-tap shortcuts</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {[
                    { key: 'farms', kind: 'tractor', label: 'Register Farm', sub: 'Add land & GPS' },
                    { key: 'intelligence', kind: 'camera', label: 'Photo Check', sub: 'AI crop & disease' },
                    { key: 'weather', kind: 'weather', label: 'Weather', sub: 'Rain & forecast' },
                    { key: 'insurance', kind: 'shield', label: 'Insurance Schemes', sub: 'Find best plan' },
                    { key: 'claims', kind: 'raincrop', label: 'Report Claim', sub: 'Crop loss claim' },
                  ].map((tile) => (
                    <button
                      key={tile.key}
                      type="button"
                      onClick={() => setSection(tile.key)}
                      className="rounded-md border border-[#C9D8C7] bg-white hover:bg-white hover:border-[#204B37] p-3.5 flex flex-col items-center text-center gap-2 transition-colors cursor-pointer"
                    >
                      <FarmerPictogram kind={tile.kind} size="lg" />
                      <div>
                        <p className="text-sm font-bold text-[#204B37] leading-tight">{tile.label}</p>
                        <p className="text-xs text-[#204B37]/70 mt-0.5">{tile.sub}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Registered Farms', value: data?.summary?.totalFarms ?? 0 },
                  { label: 'Cultivated Land', value: `${data?.summary?.totalAreaHa ?? 0} Ha` },
                  { label: 'Predicted Production', value: `${data?.summary?.predictedProductionTons ?? 0} t` },
                  { label: 'Active Policies', value: data?.summary?.activePolicies ?? 0 },
                  { label: 'Pending Applications', value: data?.summary?.pendingApplications ?? 0 },
                  { label: 'Pending Claims', value: data?.summary?.pendingClaims ?? 0 },
                  { label: 'Open Grievances', value: data?.summary?.openGrievances ?? 0 },
                  { label: 'Active Crops', value: data?.summary?.activeCrops ?? 0 },
                ].map((kpi) => (
                  <VelocityTiltCard key={kpi.label} maxTilt={3.5} className="rounded-md border border-[#C9D8C7] bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#204B37]/70">{kpi.label}</p>
                    <p className="mt-1.5 font-serif-editorial text-3xl font-semibold text-[#204B37] tabular-nums">{kpi.value}</p>
                  </VelocityTiltCard>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Estimated Yield Chart */}
                <div className="lg:col-span-7 rounded-md border border-[#C9D8C7] bg-white p-5">
                  <h2 className="text-base font-bold text-[#204B37] mb-1">Estimated Production by Farm (Tonnes)</h2>
                  <p className="text-xs text-[#204B37]/70 mb-3">Agronomic model estimate — distinct from actual harvested yield.</p>
                  <div className="h-[240px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data?.yields || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#C9D8C7" vertical={false} />
                        <XAxis dataKey="farmName" tick={{ fontSize: 11, fill: '#204B37' }} />
                        <YAxis tick={{ fontSize: 11, fill: '#5A6B5E' }} />
                        <Tooltip />
                        <Bar dataKey="totalProductionTons" name="Predicted (Tonnes)" fill="#204B37" radius={[2, 2, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Live Weather Snapshot */}
                <div className="lg:col-span-5 rounded-md border border-[#C9D8C7] bg-white p-5 space-y-3">
                  <h2 className="text-base font-bold text-[#204B37] flex items-center gap-2">
                    <CloudSun className="w-5 h-5 text-[#204B37]" />
                    Live Weather Intelligence
                  </h2>
                  {intel?.weather ? (
                    <div className="space-y-3">
                      <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-3.5 flex items-center justify-between">
                        <div>
                          <p className="text-xs text-[#204B37]/70">{intel.farm?.name} • {intel.weather.source}</p>
                          <p className="font-serif-editorial text-3xl font-semibold text-[#204B37] tabular-nums">{intel.weather.current.temperatureC}°C</p>
                          <p className="text-xs font-medium text-[#204B37]">{intel.weather.current.condition}</p>
                        </div>
                        <div className="text-right text-xs text-[#204B37]/70 space-y-0.5">
                          <p>Humidity: {intel.weather.current.humidityPct}%</p>
                          <p>Rain: {intel.weather.current.precipitationMm} mm</p>
                          <p>Wind: {intel.weather.current.windSpeedKmh} km/h</p>
                        </div>
                      </div>
                      {intel.weather.alerts?.length > 0 ? (
                        <ul className="space-y-1 text-xs text-[#5E2135] bg-[#F3E7EA] border border-[#792E46]/40 rounded-sm p-3">
                          {intel.weather.alerts.map((al) => <li key={al}>⚠ {al}</li>)}
                        </ul>
                      ) : (
                        <p className="text-xs text-[#204B37] font-medium">No extreme weather alerts detected for this parcel.</p>
                      )}
                    </div>
                  ) : (
                    <p className="text-xs text-[#204B37]/70">Select a registered farm to fetch live Open-Meteo weather data.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. PROFILE */}
          {section === 'profile' && (
            <div className="rounded-md border border-[#C9D8C7] bg-white p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C9D8C7] pb-3">
                <div>
                  <h1 className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#204B37]">Farmer Profile & KYC</h1>
                  <p className="text-xs text-[#204B37]/70">Sensitive bank/Aadhaar identifiers are masked for protection.</p>
                </div>
                <Badge status={profile?.kycStatus || (user?.verified ? 'Verified' : 'Pending Verification')} />
              </div>

              <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#204B37] mb-1">Full Name</label>
                  <input value={profileForm.name} onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#204B37] mb-1">Phone</label>
                  <input value={profileForm.phone} onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#204B37] mb-1">State</label>
                  <input value={profileForm.state} onChange={(e) => setProfileForm((p) => ({ ...p, state: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#204B37] mb-1">District</label>
                  <input value={profileForm.district} onChange={(e) => setProfileForm((p) => ({ ...p, district: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#204B37] mb-1">Bank Name (Masked Display)</label>
                  <input value={profileForm.bankName} onChange={(e) => setProfileForm((p) => ({ ...p, bankName: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#204B37] mb-1">IFSC Code</label>
                  <input value={profileForm.ifsc} onChange={(e) => setProfileForm((p) => ({ ...p, ifsc: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                </div>
                <div className="sm:col-span-2 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-3 text-xs text-[#204B37] flex flex-wrap gap-6">
                  <span><strong>Farmer ID:</strong> {profile?.farmerId || 'N/A'}</span>
                  <span><strong>Aadhaar:</strong> {profile?.aadhaarMasked || 'Masked'}</span>
                  <span><strong>Account:</strong> {profile?.accountMasked || 'Masked'}</span>
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="rounded-sm bg-[#204B37] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]">
                    Save Profile Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 3. FARMS & LAND MANAGEMENT */}
          {section === 'farms' && (
            <div className="space-y-6">
              <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Farm & Land Management</h1>

              <div className="rounded-md border border-[#C9D8C7] bg-white p-5 space-y-3">
                <h2 className="text-base font-bold text-[#204B37]">Interactive Farm Locations Map (OpenStreetMap)</h2>
                <p className="text-xs text-[#204B37]/70">
                  Green = Verified • Gold = Pending / Under Review • Red = Discrepancy Flagged. Click anywhere on the map to fill GPS coordinates for a new farm parcel.
                </p>
                <FarmLocationsMap
                  farms={data?.farms || []}
                  selectedFarmId={selectedFarmId}
                  onSelectFarm={setSelectedFarmId}
                  onPickCoords={
                    canModifyFarms ? (lat, lng) => setFarmForm((p) => ({ ...p, lat: String(lat), lng: String(lng) })) : undefined
                  }
                />
              </div>

              {canModifyFarms && (
                <form onSubmit={handleAddFarm} className="rounded-md border border-[#C9D8C7] bg-white p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#204B37] flex items-center gap-2">
                    <Plus className="w-5 h-5 text-[#204B37]" />
                    Register New {user?.role === 'renter_farmer' ? 'Rented / Leased' : 'Land'} Parcel
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    <input required placeholder="Farm / Field Name" value={farmForm.name} onChange={(e) => setFarmForm((p) => ({ ...p, name: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                    <input required placeholder="Land Parcel / Khasra ID" value={farmForm.parcelId} onChange={(e) => setFarmForm((p) => ({ ...p, parcelId: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                    <input required placeholder="District" value={farmForm.district} onChange={(e) => setFarmForm((p) => ({ ...p, district: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                    <input required type="number" step="0.01" min="0.01" placeholder="Area (Hectares)" value={farmForm.areaHa} onChange={(e) => setFarmForm((p) => ({ ...p, areaHa: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                    <input required placeholder="Crop (e.g. Wheat, Paddy)" value={farmForm.crop} onChange={(e) => setFarmForm((p) => ({ ...p, crop: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                    <select value={farmForm.season} onChange={(e) => setFarmForm((p) => ({ ...p, season: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]">
                      <option>Kharif</option>
                      <option>Rabi</option>
                      <option>Annual</option>
                    </select>
                    <input type="date" value={farmForm.sowingDate} onChange={(e) => setFarmForm((p) => ({ ...p, sowingDate: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                    <input placeholder="Document filename (RoR / Lease)" value={farmForm.documentName} onChange={(e) => setFarmForm((p) => ({ ...p, documentName: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                    <input placeholder="GPS Latitude" value={farmForm.lat} onChange={(e) => setFarmForm((p) => ({ ...p, lat: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                    <input placeholder="GPS Longitude" value={farmForm.lng} onChange={(e) => setFarmForm((p) => ({ ...p, lng: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                  </div>
                  <button type="submit" className="rounded-sm bg-[#204B37] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]">
                    Save Land Parcel
                  </button>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(data?.farms || []).map((f) => (
                  <article key={f.id} className="rounded-md border border-[#C9D8C7] bg-white p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-[#204B37]">{f.name}</h3>
                        <p className="text-xs text-[#204B37]/70">{f.parcelId} • {f.ownershipType}</p>
                      </div>
                      <Badge status={f.verificationStatus} />
                    </div>
                    <p className="text-xs text-[#204B37]">
                      <strong>{f.crop}</strong> ({f.season}) • {f.areaHa} Ha • {f.district}, {f.state}
                    </p>
                    <p className="text-xs text-[#204B37]/70">Stage: {f.growthStage} • GPS: {f.lat}, {f.lng}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFarmId(f.id);
                        setSection('intelligence');
                      }}
                      className="text-xs font-semibold text-[#204B37] hover:underline"
                    >
                      Run AI Intelligence & Hybrid Verification →
                    </button>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 4. AI CROP INTELLIGENCE & HYBRID VERIFICATION */}
          {section === 'intelligence' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">AI Crop Intelligence & Hybrid Verification</h1>
                <select
                  value={selectedFarmId}
                  onChange={(e) => setSelectedFarmId(e.target.value)}
                  className="rounded-sm border border-[#C9D8C7] bg-white px-3.5 py-2 text-sm font-semibold text-[#204B37]"
                >
                  {(data?.farms || []).map((f) => (
                    <option key={f.id} value={f.id}>{f.name} ({f.crop})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Upload Photo for Crop ID / Disease Detection */}
                <div className="lg:col-span-6 rounded-md border border-[#C9D8C7] bg-white p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#204B37] flex items-center gap-2">
                    <Upload className="w-5 h-5 text-[#204B37]" />
                    Crop Identification & Disease Detection
                  </h2>
                  <p className="text-xs text-[#204B37]/70">
                    Uses live server-side Gemini Vision when <code>GEMINI_API_KEY</code> is set in <code>.env</code>. Predictions are saved against the farm and automatically cross-checked for mismatches.
                  </p>
                  <div className="flex gap-2">
                    {[
                      { id: 'crop_identification', label: 'Crop Identification' },
                      { id: 'disease_detection', label: 'Disease / Damage Check' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setVisionTask(t.id)}
                        className={`rounded-sm border px-3 py-1.5 text-xs font-semibold ${
                          visionTask === t.id ? 'border-[#204B37] bg-[#FFFFFF] text-[#204B37] font-bold' : 'border-[#C9D8C7] bg-white text-[#204B37]'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <label className="flex flex-col items-center justify-center rounded-md border-2 border-dashed border-[#C9D8C7] bg-white p-6 cursor-pointer hover:border-[#204B37]">
                    {visionBusy ? <Loader2 className="w-6 h-6 animate-spin text-[#204B37]" /> : <Sparkles className="w-6 h-6 text-[#204B37]" />}
                    <span className="mt-2 text-sm font-semibold text-[#204B37]">
                      {visionBusy ? 'Analyzing crop photograph...' : 'Click to upload crop photograph (JPG/PNG)'}
                    </span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={visionBusy} />
                  </label>

                  {visionResult && (
                    <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-4 text-xs space-y-1.5">
                      <p className="font-bold text-[#204B37]">
                        {visionResult.vision.configured ? `AI Result (${visionResult.vision.provider})` : 'Recorded (Vision API Key Required)'}
                      </p>
                      <p className="text-[#204B37]">{visionResult.vision.summary || visionResult.vision.disclaimer}</p>
                      {visionResult.vision.confidence != null && (
                        <p className="font-semibold text-[#204B37]">Confidence: {visionResult.vision.confidence}%</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Growth Stage & Yield Prediction */}
                <div className="lg:col-span-6 rounded-md border border-[#C9D8C7] bg-white p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#204B37]">Growth Stage & Yield Forecast</h2>
                    <button type="button" onClick={() => loadFarmIntelligence(selectedFarmId)} className="text-xs font-semibold text-[#204B37] inline-flex items-center gap-1">
                      <RefreshCw className={`w-3.5 h-3.5 ${intelLoading ? 'animate-spin' : ''}`} /> Refresh
                    </button>
                  </div>
                  {intel?.growth && (
                    <div className="space-y-3 text-sm">
                      <div className="rounded-sm bg-white border border-[#C9D8C7] p-3.5">
                        <p className="text-xs text-[#204B37]/70">Current Stage ({intel.growth.progressPct}% maturity progress)</p>
                        <p className="text-base font-bold text-[#204B37]">{intel.growth.currentStage}</p>
                        <div className="mt-2 h-2 w-full rounded-full bg-[#C9D8C7] overflow-hidden">
                          <div className="h-full bg-[#204B37]" style={{ width: `${intel.growth.progressPct}%` }} />
                        </div>
                        <p className="mt-1.5 text-xs text-[#204B37]/70">
                          Age: {intel.growth.estimatedAgeDays} days • Remaining to maturity: ~{intel.growth.estimatedDaysToMaturity} days
                        </p>
                      </div>

                      <div className="rounded-sm bg-[#FFFFFF] border border-[#C9D8C7] p-3.5">
                        <p className="text-xs font-semibold text-[#204B37]">Predicted Yield (Model Estimate — Not Harvested Actual)</p>
                        <p className="text-xl font-bold text-[#204B37]">
                          {intel.yield.predictedYieldTph} t/ha • {intel.yield.totalProductionTons} tonnes total
                        </p>
                        <p className="text-xs text-[#204B37]/70">Uncertainty range: {intel.yield.uncertaintyRange}</p>
                      </div>

                      <ProgressButton
                        type="button"
                        onClick={handleRunHybridVerify}
                        loading={verifyBusy}
                        done={verifyDone}
                        progressLabel="Running Hybrid Check..."
                        doneLabel="Verification Report Ready"
                        className="w-full rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]"
                      >
                        Run Hybrid Crop Verification Check
                      </ProgressButton>
                    </div>
                  )}
                </div>
              </div>

              {/* Verification History */}
              <div className="rounded-md border border-[#C9D8C7] bg-white p-5">
                <h2 className="text-base font-bold text-[#204B37] mb-3">Hybrid Verification Reports</h2>
                {(intel?.verification || []).length === 0 ? (
                  <p className="text-xs text-[#204B37]/70">No verification report generated yet for this farm.</p>
                ) : (
                  <div className="space-y-2.5">
                    {intel.verification.map((vr) => (
                      <div key={vr.id} className="rounded-sm border border-[#C9D8C7] bg-white p-3.5 text-xs flex flex-wrap justify-between gap-2">
                        <div>
                          <p className="font-bold text-[#204B37]">{vr.id} — {vr.confidenceLabel}</p>
                          <p className="text-[#204B37]/70">Declared: {vr.declaredCrop} ({vr.declaredAreaHa} Ha) • AI: {vr.aiStatus} • Satellite: {vr.satelliteStatus}</p>
                        </div>
                        <Badge status={vr.status} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 5. WEATHER & SATELLITE */}
          {section === 'weather' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Weather & Satellite (NDVI) Monitoring</h1>
                <select value={selectedFarmId} onChange={(e) => setSelectedFarmId(e.target.value)} className="rounded-sm border border-[#C9D8C7] bg-white px-3.5 py-2 text-sm font-semibold text-[#204B37]">
                  {(data?.farms || []).map((f) => <option key={f.id} value={f.id}>{f.name} ({f.district})</option>)}
                </select>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="rounded-md border border-[#C9D8C7] bg-white p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#204B37] flex items-center gap-2">
                    <CloudSun className="w-5 h-5 text-[#204B37]" />
                    Live Weather Forecast (Open-Meteo)
                  </h2>
                  {intel?.weather ? (
                    <>
                      <p className="text-xs text-[#204B37]/70">Source: {intel.weather.source} • Risk: <strong>{intel.weather.riskLevel}</strong></p>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {intel.weather.forecast.map((d) => (
                          <div key={d.date} className="rounded-sm border border-[#C9D8C7] bg-white p-2.5 text-center text-xs">
                            <p className="font-bold text-[#204B37]">{d.date.slice(5)}</p>
                            <p className="mt-1 font-semibold text-[#204B37]">{d.maxC}° / {d.minC}°</p>
                            <p className="text-[11px] text-[#204B37]/70">{d.rainMm} mm</p>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-[#204B37]/70">Live weather currently unavailable for this parcel.</p>
                  )}
                </div>

                <div className="rounded-md border border-[#C9D8C7] bg-white p-6 space-y-3">
                  <h2 className="text-lg font-bold text-[#204B37] flex items-center gap-2">
                    <Satellite className="w-5 h-5 text-[#204B37]" />
                    Satellite & NDVI Monitoring
                  </h2>
                  <div className="rounded-sm border border-dashed border-[#C9D8C7] bg-white p-4 space-y-2 text-xs text-[#204B37]">
                    <p className="font-bold text-[#204B37]">Status: {intel?.satellite?.status || 'Integration Required'}</p>
                    <p>{intel?.satellite?.limitations || 'Configure Sentinel Hub / Bhuvan API credentials to ingest real NDVI imagery. No synthetic NDVI data is generated.'}</p>
                    <a href="https://pmfby.gov.in/yestech/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#204B37] hover:underline">
                      <span>Official YES-Tech Portal</span> <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 6. INSURANCE SCHEMES & RECOMMENDATION ENGINE */}
          {section === 'insurance' && (
            <div className="space-y-6">
              <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Crop Insurance Intelligence & Recommender</h1>

              <form onSubmit={handleRecommend} className="rounded-md border border-[#C9D8C7] bg-[#FFFFFF] p-5 space-y-4">
                <h2 className="text-base font-bold text-[#204B37]">Smart Scheme Recommendation Engine</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <select value={recForm.state} onChange={(e) => setRecForm((p) => ({ ...p, state: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]">
                    <option>Madhya Pradesh</option><option>Maharashtra</option><option>West Bengal</option><option>Bihar</option><option>Gujarat</option><option>Rajasthan</option><option>Uttar Pradesh</option><option>Karnataka</option><option>Odisha</option><option>Himachal Pradesh</option>
                  </select>
                  <input placeholder="Crop (e.g. Wheat)" value={recForm.crop} onChange={(e) => setRecForm((p) => ({ ...p, crop: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                  <select value={recForm.season} onChange={(e) => setRecForm((p) => ({ ...p, season: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]">
                    <option>Kharif</option><option>Rabi</option><option>Annual</option>
                  </select>
                  <input type="number" step="0.1" min="0.1" placeholder="Area (Ha)" value={recForm.areaHa} onChange={(e) => setRecForm((p) => ({ ...p, areaHa: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                  <button type="submit" className="rounded-sm bg-[#204B37] px-4 py-2 text-sm font-semibold text-white hover:bg-[#183829]">
                    Recommend Schemes
                  </button>
                </div>
              </form>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {(recs.length > 0 ? recs : schemes).map((sch) => (
                  <article key={sch.id} className="rounded-md border border-[#C9D8C7] bg-white p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="rounded bg-[#FFFFFF] px-2 py-0.5 text-[10px] font-bold uppercase text-[#204B37]">{sch.scope} Scheme</span>
                        <h3 className="mt-1.5 text-base font-bold text-[#204B37]">{sch.name}</h3>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {sch.fit && <Badge status={sch.fit === 'Strong Match' ? 'Approved' : 'Under Review'} />}
                        <LiquidHeartButton
                          active={isFavorite(`sch-${sch.id}`)}
                          onToggle={() => toggleFavorite(`sch-${sch.id}`)}
                          label={sch.name}
                        />
                      </div>
                    </div>
                    <p className="text-xs text-[#204B37]"><strong>Premium:</strong> {sch.premiumDetails}</p>
                    <p className="text-xs text-[#204B37]/70"><strong>Coverage:</strong> {sch.coverage}</p>
                    <p className="text-xs text-[#204B37]/70"><strong>Status:</strong> {sch.validity}</p>
                    {sch.estimatedReference && (
                      <div className="rounded-sm bg-[#FFFFFF] px-3 py-2 text-xs text-[#204B37]">
                        Cap Estimate ({sch.estimatedReference.season} {sch.estimatedReference.capRate}%): <strong>₹{sch.estimatedReference.estCapPremium.toLocaleString('en-IN')}</strong> on ref Sum Insured ₹{sch.estimatedReference.estSumInsured.toLocaleString('en-IN')}.
                      </div>
                    )}
                    <a href={sch.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-[#204B37] hover:underline">
                      <span>Official Scheme Portal</span> <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 7. APPLICATIONS & CLAIMS */}
          {section === 'claims' && (
            <div className="space-y-6">
              <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Insurance Applications, Policies & Claims</h1>

              {canModifyFarms && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <form onSubmit={handleApplyInsurance} className="rounded-md border border-[#C9D8C7] bg-white p-5 space-y-3">
                    <h2 className="text-base font-bold text-[#204B37]">Initiate Insurance Application</h2>
                    <select required value={appForm.farmId} onChange={(e) => setAppForm((p) => ({ ...p, farmId: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]">
                      {(data?.farms || []).map((f) => <option key={f.id} value={f.id}>{f.name} ({f.crop}, {f.areaHa} Ha)</option>)}
                    </select>
                    <select value={appForm.schemeCode} onChange={(e) => setAppForm((p) => ({ ...p, schemeCode: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]">
                      <option value="PMFBY">PMFBY</option>
                      <option value="RWBCIS">RWBCIS</option>
                    </select>
                    <input placeholder="Supporting Document Name (e.g. Sowing_Cert.pdf)" value={appForm.documentName} onChange={(e) => setAppForm((p) => ({ ...p, documentName: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                    <button type="submit" className="rounded-sm bg-[#204B37] px-4 py-2 text-sm font-semibold text-white hover:bg-[#183829]">
                      Submit Application
                    </button>
                  </form>

                  <form onSubmit={handleSubmitClaim} className="rounded-md border border-[#C9D8C7] bg-white p-5 space-y-3">
                    <h2 className="text-base font-bold text-[#204B37]">Register Crop Loss Claim</h2>
                    <select required value={claimForm.policyId} onChange={(e) => setClaimForm((p) => ({ ...p, policyId: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]">
                      {(data?.policies || []).length === 0 ? <option value="">No active policies</option> : data.policies.map((pol) => <option key={pol.id} value={pol.id}>{pol.id} ({pol.crop})</option>)}
                    </select>
                    <div className="grid grid-cols-2 gap-2.5">
                      <input required placeholder="Cause (e.g. Hailstorm)" value={claimForm.cause} onChange={(e) => setClaimForm((p) => ({ ...p, cause: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                      <input required type="date" value={claimForm.lossDate} onChange={(e) => setClaimForm((p) => ({ ...p, lossDate: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                    </div>
                    <textarea required rows={2} placeholder="Damage description..." value={claimForm.description} onChange={(e) => setClaimForm((p) => ({ ...p, description: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                    <button type="submit" disabled={!(data?.policies || []).length} className="rounded-sm bg-[#204B37] px-4 py-2 text-sm font-semibold text-white hover:bg-[#183829] disabled:opacity-50">
                      Submit Claim
                    </button>
                  </form>
                </div>
              )}

              <div className="rounded-md border border-[#C9D8C7] bg-white p-5 space-y-3">
                <h2 className="text-base font-bold text-[#204B37]">My Applications & Policies</h2>
                <div className="overflow-x-auto portal-scroll">
                  <table className="w-full text-left text-xs min-w-[600px]">
                    <thead>
                      <tr className="border-b border-[#C9D8C7] bg-[#FFFFFF] text-[#204B37] uppercase">
                        <th className="p-2.5">App ID</th><th className="p-2.5">Scheme</th><th className="p-2.5">Crop</th><th className="p-2.5">Area</th><th className="p-2.5">Farmer Cap</th><th className="p-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#C9D8C7]">
                      {(data?.applications || []).map((a) => (
                        <tr key={a.id} className="odd:bg-white even:bg-white">
                          <td className="p-2.5 font-bold text-[#204B37]">{a.id}</td>
                          <td className="p-2.5 text-[#204B37]">{a.schemeCode}</td>
                          <td className="p-2.5 text-[#204B37]">{a.crop}</td>
                          <td className="p-2.5 text-[#204B37]">{a.areaHa} Ha</td>
                          <td className="p-2.5 text-[#204B37]">₹{a.farmerPremiumCap?.toLocaleString('en-IN')}</td>
                          <td className="p-2.5"><Badge status={a.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-md border border-[#C9D8C7] bg-white p-5 space-y-3">
                <h2 className="text-base font-bold text-[#204B37]">My Claims</h2>
                {(data?.claims || []).length === 0 ? (
                  <p className="text-xs text-[#204B37]/70">No claims submitted yet.</p>
                ) : (
                  <div className="space-y-2.5">
                    {data.claims.map((c) => (
                      <div key={c.id} className="rounded-sm border border-[#C9D8C7] bg-white p-3.5 text-xs flex flex-wrap justify-between gap-2">
                        <div>
                          <p className="font-bold text-[#204B37]">{c.id} • {c.crop} ({c.cause})</p>
                          <p className="text-[#204B37]/70">{c.description} {c.decisionNotes ? `— Decision: ${c.decisionNotes}` : ''}</p>
                        </div>
                        <Badge status={c.status} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 8. GRIEVANCES */}
          {section === 'grievances' && (
            <div className="space-y-6">
              <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Grievances & Support</h1>
              <form onSubmit={handleSubmitGrievance} className="rounded-md border border-[#C9D8C7] bg-white p-6 space-y-3 max-w-2xl">
                <h2 className="text-base font-bold text-[#204B37]">Submit New Grievance</h2>
                <select value={grvForm.category} onChange={(e) => setGrvForm((p) => ({ ...p, category: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]">
                  <option>General Query</option>
                  <option>Document Verification Delay</option>
                  <option>Claim Delay</option>
                  <option>Premium Discrepancy</option>
                </select>
                <input required placeholder="Subject" value={grvForm.subject} onChange={(e) => setGrvForm((p) => ({ ...p, subject: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                <textarea required rows={3} placeholder="Describe your grievance..." value={grvForm.description} onChange={(e) => setGrvForm((p) => ({ ...p, description: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2 text-sm text-[#204B37]" />
                <button type="submit" className="rounded-sm bg-[#204B37] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]">
                  Submit Grievance
                </button>
              </form>

              <div className="space-y-3">
                {(data?.grievances || []).map((g) => (
                  <div key={g.id} className="rounded-md border border-[#C9D8C7] bg-white p-4 text-sm flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="font-bold text-[#204B37]">{g.id}: {g.subject}</p>
                      <p className="text-xs text-[#204B37]/70">{g.category} • {g.description}</p>
                      {g.response && <p className="mt-1.5 text-xs font-medium text-[#204B37]">Admin Response: {g.response}</p>}
                    </div>
                    <Badge status={g.status} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      </SkeletonHandoff>
    </PortalLayout>
  );
}
