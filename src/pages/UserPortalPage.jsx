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

const STATUS_BADGE = {
  Approved: 'bg-[#F5E9B5] text-[#24451F] border-[#4F7F2B]/30',
  Verified: 'bg-[#F5E9B5] text-[#24451F] border-[#4F7F2B]/30',
  Active: 'bg-[#F5E9B5] text-[#24451F] border-[#4F7F2B]/30',
  Resolved: 'bg-[#F5E9B5] text-[#24451F] border-[#4F7F2B]/30',
  'Under Review': 'bg-[#F5E9B5] text-[#4F7F2B] border-[#8DBB55]/50',
  Applied: 'bg-[#F5E9B5] text-[#4F7F2B] border-[#8DBB55]/50',
  Submitted: 'bg-[#F5E9B5] text-[#4F7F2B] border-[#8DBB55]/50',
  Open: 'bg-[#F5E9B5] text-[#4F7F2B] border-[#8DBB55]/50',
  'Pending Verification': 'bg-[#F5E9B5] text-[#4F7F2B] border-[#8DBB55]/50',
  'Pending Documents': 'bg-[#F5E9B5] text-[#7D4447] border-[#8DBB55]',
  Rejected: 'bg-[#F5E9B5] text-[#7D4447] border-[#8DBB55]',
  'Discrepancy Flagged': 'bg-[#F5E9B5] text-[#7D4447] border-[#8DBB55]',
};

function Badge({ status }) {
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE[status] || 'bg-[#FFF8E5] text-[#4D6648] border-[#C8D3A8]'}`}>
      {status}
    </span>
  );
}

export default function UserPortalPage() {
  const { user, profile, apiFetch, refreshSession } = useAuth();
  const [section, setSection] = useState('dashboard');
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
    try {
      const res = await apiFetch('/api/intelligence/verify', {
        method: 'POST',
        body: JSON.stringify({ farmId: selectedFarmId }),
      });
      flash(
        res.report.discrepancyCount > 0 ? 'warning' : 'success',
        `Hybrid Verification Report ${res.report.id}: ${res.report.confidenceLabel}.`
      );
      await loadDashboard();
      await loadFarmIntelligence(selectedFarmId);
    } catch (err) {
      flash('error', err.message);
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
          className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
            feedback.type === 'error'
              ? 'border-[#8DBB55] bg-[#F5E9B5] text-[#24451F]'
              : feedback.type === 'warning'
              ? 'border-[#8DBB55]/70 bg-[#F5E9B5] text-[#24451F]'
              : 'border-[#4F7F2B]/40 bg-[#F5E9B5] text-[#24451F]'
          }`}
        >
          {feedback.type === 'error' ? <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" /> : <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />}
          <span>{feedback.text}</span>
        </div>
      )}

      {loading ? (
        <div className="py-20 flex items-center justify-center gap-2 text-sm text-[#4D6648]">
          <Loader2 className="w-5 h-5 animate-spin text-[#4F7F2B]" />
          <span>Loading your agricultural ecosystem...</span>
        </div>
      ) : (
        <>
          {/* 1. DASHBOARD */}
          {section === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold text-[#24451F]">Namaste, {user?.name}</h1>
                  <p className="text-sm text-[#4D6648]">
                    {user?.role === 'farm_assistant'
                      ? 'Assigned farm monitoring workspace (restricted permissions).'
                      : 'Overview of your farms, crop intelligence, weather alerts, and insurance status.'}
                  </p>
                </div>
                <Link
                  to="/tutorials"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#4F7F2B] bg-white px-3.5 py-2 text-xs font-semibold text-[#4F7F2B] hover:bg-[#F5E9B5]"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Tutorials & Learning Centre</span>
                </Link>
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
                  <div key={kpi.label} className="rounded-xl border border-[#C8D3A8] bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#4D6648]">{kpi.label}</p>
                    <p className="mt-1.5 text-2xl font-bold text-[#24451F] tabular-nums">{kpi.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Estimated Yield Chart */}
                <div className="lg:col-span-7 rounded-xl border border-[#C8D3A8] bg-white p-5">
                  <h2 className="text-base font-bold text-[#24451F] mb-1">Estimated Production by Farm (Tonnes)</h2>
                  <p className="text-xs text-[#4D6648] mb-3">Agronomic model estimate — distinct from actual harvested yield.</p>
                  <div className="h-[240px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data?.yields || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F5E9B5" vertical={false} />
                        <XAxis dataKey="farmName" tick={{ fontSize: 11, fill: '#24451F' }} />
                        <YAxis tick={{ fontSize: 11, fill: '#4D6648' }} />
                        <Tooltip />
                        <Bar dataKey="totalProductionTons" name="Predicted (Tonnes)" fill="#4F7F2B" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Live Weather Snapshot */}
                <div className="lg:col-span-5 rounded-xl border border-[#C8D3A8] bg-white p-5 space-y-3">
                  <h2 className="text-base font-bold text-[#24451F] flex items-center gap-2">
                    <CloudSun className="w-5 h-5 text-[#4F7F2B]" />
                    Live Weather Intelligence
                  </h2>
                  {intel?.weather ? (
                    <div className="space-y-3">
                      <div className="rounded-lg bg-[#F5E9B5] p-3.5 flex items-center justify-between">
                        <div>
                          <p className="text-xs text-[#4D6648]">{intel.farm?.name} • {intel.weather.source}</p>
                          <p className="text-2xl font-bold text-[#24451F]">{intel.weather.current.temperatureC}°C</p>
                          <p className="text-xs font-medium text-[#4F7F2B]">{intel.weather.current.condition}</p>
                        </div>
                        <div className="text-right text-xs text-[#4D6648] space-y-0.5">
                          <p>Humidity: {intel.weather.current.humidityPct}%</p>
                          <p>Rain: {intel.weather.current.precipitationMm} mm</p>
                          <p>Wind: {intel.weather.current.windSpeedKmh} km/h</p>
                        </div>
                      </div>
                      {intel.weather.alerts?.length > 0 ? (
                        <ul className="space-y-1 text-xs text-[#24451F] bg-[#F5E9B5] rounded-lg p-3">
                          {intel.weather.alerts.map((al) => <li key={al}>⚠ {al}</li>)}
                        </ul>
                      ) : (
                        <p className="text-xs text-[#4F7F2B] font-medium">No extreme weather alerts detected for this parcel.</p>
                      )}
                    </div>
                  ) : (
                    <p className="text-xs text-[#4D6648]">Select a registered farm to fetch live Open-Meteo weather data.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. PROFILE */}
          {section === 'profile' && (
            <div className="rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5E9B5] pb-3">
                <div>
                  <h1 className="text-xl font-bold text-[#24451F]">Farmer Profile & KYC</h1>
                  <p className="text-xs text-[#4D6648]">Sensitive bank/Aadhaar identifiers are masked for protection.</p>
                </div>
                <Badge status={profile?.kycStatus || (user?.verified ? 'Verified' : 'Pending Verification')} />
              </div>

              <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#24451F] mb-1">Full Name</label>
                  <input value={profileForm.name} onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#24451F] mb-1">Phone</label>
                  <input value={profileForm.phone} onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#24451F] mb-1">State</label>
                  <input value={profileForm.state} onChange={(e) => setProfileForm((p) => ({ ...p, state: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#24451F] mb-1">District</label>
                  <input value={profileForm.district} onChange={(e) => setProfileForm((p) => ({ ...p, district: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#24451F] mb-1">Bank Name (Masked Display)</label>
                  <input value={profileForm.bankName} onChange={(e) => setProfileForm((p) => ({ ...p, bankName: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#24451F] mb-1">IFSC Code</label>
                  <input value={profileForm.ifsc} onChange={(e) => setProfileForm((p) => ({ ...p, ifsc: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                </div>
                <div className="sm:col-span-2 rounded-lg bg-[#F5E9B5] p-3 text-xs text-[#24451F] flex flex-wrap gap-6">
                  <span><strong>Farmer ID:</strong> {profile?.farmerId || 'N/A'}</span>
                  <span><strong>Aadhaar:</strong> {profile?.aadhaarMasked || 'Masked'}</span>
                  <span><strong>Account:</strong> {profile?.accountMasked || 'Masked'}</span>
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="rounded-lg bg-[#4F7F2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3E6621]">
                    Save Profile Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 3. FARMS & LAND MANAGEMENT */}
          {section === 'farms' && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-[#24451F]">Farm & Land Management</h1>

              <div className="rounded-xl border border-[#C8D3A8] bg-white p-5 space-y-3">
                <h2 className="text-base font-bold text-[#24451F]">Interactive Farm Locations Map (OpenStreetMap)</h2>
                <p className="text-xs text-[#4D6648]">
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
                <form onSubmit={handleAddFarm} className="rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#24451F] flex items-center gap-2">
                    <Plus className="w-5 h-5 text-[#4F7F2B]" />
                    Register New {user?.role === 'renter_farmer' ? 'Rented / Leased' : 'Land'} Parcel
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    <input required placeholder="Farm / Field Name" value={farmForm.name} onChange={(e) => setFarmForm((p) => ({ ...p, name: e.target.value }))} className="rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                    <input required placeholder="Land Parcel / Khasra ID" value={farmForm.parcelId} onChange={(e) => setFarmForm((p) => ({ ...p, parcelId: e.target.value }))} className="rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                    <input required placeholder="District" value={farmForm.district} onChange={(e) => setFarmForm((p) => ({ ...p, district: e.target.value }))} className="rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                    <input required type="number" step="0.01" min="0.01" placeholder="Area (Hectares)" value={farmForm.areaHa} onChange={(e) => setFarmForm((p) => ({ ...p, areaHa: e.target.value }))} className="rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                    <input required placeholder="Crop (e.g. Wheat, Paddy)" value={farmForm.crop} onChange={(e) => setFarmForm((p) => ({ ...p, crop: e.target.value }))} className="rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                    <select value={farmForm.season} onChange={(e) => setFarmForm((p) => ({ ...p, season: e.target.value }))} className="rounded-lg border border-[#C8D3A8] bg-white px-3 py-2 text-sm">
                      <option>Kharif</option>
                      <option>Rabi</option>
                      <option>Annual</option>
                    </select>
                    <input type="date" value={farmForm.sowingDate} onChange={(e) => setFarmForm((p) => ({ ...p, sowingDate: e.target.value }))} className="rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                    <input placeholder="Document filename (RoR / Lease)" value={farmForm.documentName} onChange={(e) => setFarmForm((p) => ({ ...p, documentName: e.target.value }))} className="rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                    <input placeholder="GPS Latitude" value={farmForm.lat} onChange={(e) => setFarmForm((p) => ({ ...p, lat: e.target.value }))} className="rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                    <input placeholder="GPS Longitude" value={farmForm.lng} onChange={(e) => setFarmForm((p) => ({ ...p, lng: e.target.value }))} className="rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                  </div>
                  <button type="submit" className="rounded-lg bg-[#4F7F2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3E6621]">
                    Save Land Parcel
                  </button>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(data?.farms || []).map((f) => (
                  <article key={f.id} className="rounded-xl border border-[#C8D3A8] bg-white p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-[#24451F]">{f.name}</h3>
                        <p className="text-xs text-[#4D6648]">{f.parcelId} • {f.ownershipType}</p>
                      </div>
                      <Badge status={f.verificationStatus} />
                    </div>
                    <p className="text-xs text-[#24451F]">
                      <strong>{f.crop}</strong> ({f.season}) • {f.areaHa} Ha • {f.district}, {f.state}
                    </p>
                    <p className="text-xs text-[#4D6648]">Stage: {f.growthStage} • GPS: {f.lat}, {f.lng}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFarmId(f.id);
                        setSection('intelligence');
                      }}
                      className="text-xs font-semibold text-[#4F7F2B] hover:underline"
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
                <h1 className="text-2xl font-bold text-[#24451F]">AI Crop Intelligence & Hybrid Verification</h1>
                <select
                  value={selectedFarmId}
                  onChange={(e) => setSelectedFarmId(e.target.value)}
                  className="rounded-lg border border-[#C8D3A8] bg-white px-3.5 py-2 text-sm font-semibold text-[#24451F]"
                >
                  {(data?.farms || []).map((f) => (
                    <option key={f.id} value={f.id}>{f.name} ({f.crop})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Upload Photo for Crop ID / Disease Detection */}
                <div className="lg:col-span-6 rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#24451F] flex items-center gap-2">
                    <Upload className="w-5 h-5 text-[#4F7F2B]" />
                    Crop Identification & Disease Detection
                  </h2>
                  <p className="text-xs text-[#4D6648]">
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
                        className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                          visionTask === t.id ? 'border-[#4F7F2B] bg-[#8DBB55] text-[#24451F] font-bold' : 'border-[#C8D3A8] bg-[#FFF8E5] text-[#24451F]'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#A9B77B] bg-[#FFF8E5] p-6 cursor-pointer hover:border-[#4F7F2B]">
                    {visionBusy ? <Loader2 className="w-6 h-6 animate-spin text-[#4F7F2B]" /> : <Sparkles className="w-6 h-6 text-[#4F7F2B]" />}
                    <span className="mt-2 text-sm font-semibold text-[#24451F]">
                      {visionBusy ? 'Analyzing crop photograph...' : 'Click to upload crop photograph (JPG/PNG)'}
                    </span>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={visionBusy} />
                  </label>

                  {visionResult && (
                    <div className="rounded-lg border border-[#C8D3A8] bg-[#F5E9B5] p-4 text-xs space-y-1.5">
                      <p className="font-bold text-[#24451F]">
                        {visionResult.vision.configured ? `AI Result (${visionResult.vision.provider})` : 'Recorded (Vision API Key Required)'}
                      </p>
                      <p className="text-[#24451F]">{visionResult.vision.summary || visionResult.vision.disclaimer}</p>
                      {visionResult.vision.confidence != null && (
                        <p className="font-semibold text-[#4F7F2B]">Confidence: {visionResult.vision.confidence}%</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Growth Stage & Yield Prediction */}
                <div className="lg:col-span-6 rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#24451F]">Growth Stage & Yield Forecast</h2>
                    <button type="button" onClick={() => loadFarmIntelligence(selectedFarmId)} className="text-xs font-semibold text-[#4F7F2B] inline-flex items-center gap-1">
                      <RefreshCw className={`w-3.5 h-3.5 ${intelLoading ? 'animate-spin' : ''}`} /> Refresh
                    </button>
                  </div>
                  {intel?.growth && (
                    <div className="space-y-3 text-sm">
                      <div className="rounded-lg bg-[#FFF8E5] border border-[#C8D3A8] p-3.5">
                        <p className="text-xs text-[#4D6648]">Current Stage ({intel.growth.progressPct}% maturity progress)</p>
                        <p className="text-base font-bold text-[#24451F]">{intel.growth.currentStage}</p>
                        <div className="mt-2 h-2 w-full rounded-full bg-[#C8D3A8] overflow-hidden">
                          <div className="h-full bg-[#4F7F2B]" style={{ width: `${intel.growth.progressPct}%` }} />
                        </div>
                        <p className="mt-1.5 text-xs text-[#4D6648]">
                          Age: {intel.growth.estimatedAgeDays} days • Remaining to maturity: ~{intel.growth.estimatedDaysToMaturity} days
                        </p>
                      </div>

                      <div className="rounded-lg bg-[#F5E9B5] border border-[#C8D3A8] p-3.5">
                        <p className="text-xs font-semibold text-[#4F7F2B]">Predicted Yield (Model Estimate — Not Harvested Actual)</p>
                        <p className="text-xl font-bold text-[#24451F]">
                          {intel.yield.predictedYieldTph} t/ha • {intel.yield.totalProductionTons} tonnes total
                        </p>
                        <p className="text-xs text-[#4D6648]">Uncertainty range: {intel.yield.uncertaintyRange}</p>
                      </div>

                      <button
                        type="button"
                        onClick={handleRunHybridVerify}
                        className="w-full rounded-lg bg-[#4F7F2B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3E6621]"
                      >
                        Run Hybrid Crop Verification Check
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Verification History */}
              <div className="rounded-xl border border-[#C8D3A8] bg-white p-5">
                <h2 className="text-base font-bold text-[#24451F] mb-3">Hybrid Verification Reports</h2>
                {(intel?.verification || []).length === 0 ? (
                  <p className="text-xs text-[#4D6648]">No verification report generated yet for this farm.</p>
                ) : (
                  <div className="space-y-2.5">
                    {intel.verification.map((vr) => (
                      <div key={vr.id} className="rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-3.5 text-xs flex flex-wrap justify-between gap-2">
                        <div>
                          <p className="font-bold text-[#24451F]">{vr.id} — {vr.confidenceLabel}</p>
                          <p className="text-[#4D6648]">Declared: {vr.declaredCrop} ({vr.declaredAreaHa} Ha) • AI: {vr.aiStatus} • Satellite: {vr.satelliteStatus}</p>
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
                <h1 className="text-2xl font-bold text-[#24451F]">Weather & Satellite (NDVI) Monitoring</h1>
                <select value={selectedFarmId} onChange={(e) => setSelectedFarmId(e.target.value)} className="rounded-lg border border-[#C8D3A8] bg-white px-3.5 py-2 text-sm font-semibold">
                  {(data?.farms || []).map((f) => <option key={f.id} value={f.id}>{f.name} ({f.district})</option>)}
                </select>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-4">
                  <h2 className="text-lg font-bold text-[#24451F] flex items-center gap-2">
                    <CloudSun className="w-5 h-5 text-[#4F7F2B]" />
                    Live Weather Forecast (Open-Meteo)
                  </h2>
                  {intel?.weather ? (
                    <>
                      <p className="text-xs text-[#4D6648]">Source: {intel.weather.source} • Risk: <strong>{intel.weather.riskLevel}</strong></p>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {intel.weather.forecast.map((d) => (
                          <div key={d.date} className="rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-2.5 text-center text-xs">
                            <p className="font-bold text-[#24451F]">{d.date.slice(5)}</p>
                            <p className="mt-1 font-semibold">{d.maxC}° / {d.minC}°</p>
                            <p className="text-[11px] text-[#4D6648]">{d.rainMm} mm</p>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-[#4D6648]">Live weather currently unavailable for this parcel.</p>
                  )}
                </div>

                <div className="rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-3">
                  <h2 className="text-lg font-bold text-[#24451F] flex items-center gap-2">
                    <Satellite className="w-5 h-5 text-[#4F7F2B]" />
                    Satellite & NDVI Monitoring
                  </h2>
                  <div className="rounded-lg border border-dashed border-[#A9B77B] bg-[#FFF8E5] p-4 space-y-2 text-xs text-[#24451F]">
                    <p className="font-bold text-[#24451F]">Status: {intel?.satellite?.status || 'Integration Required'}</p>
                    <p>{intel?.satellite?.limitations || 'Configure Sentinel Hub / Bhuvan API credentials to ingest real NDVI imagery. No synthetic NDVI data is generated.'}</p>
                    <a href="https://pmfby.gov.in/yestech/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#4F7F2B] hover:underline">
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
              <h1 className="text-2xl font-bold text-[#24451F]">Crop Insurance Intelligence & Recommender</h1>

              <form onSubmit={handleRecommend} className="rounded-xl border border-[#C8D3A8] bg-[#F5E9B5] p-5 space-y-4">
                <h2 className="text-base font-bold text-[#24451F]">Smart Scheme Recommendation Engine</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <select value={recForm.state} onChange={(e) => setRecForm((p) => ({ ...p, state: e.target.value }))} className="rounded-lg border border-[#C8D3A8] bg-white px-3 py-2 text-sm">
                    <option>Madhya Pradesh</option><option>Maharashtra</option><option>West Bengal</option><option>Bihar</option><option>Gujarat</option><option>Rajasthan</option><option>Uttar Pradesh</option><option>Karnataka</option><option>Odisha</option><option>Himachal Pradesh</option>
                  </select>
                  <input placeholder="Crop (e.g. Wheat)" value={recForm.crop} onChange={(e) => setRecForm((p) => ({ ...p, crop: e.target.value }))} className="rounded-lg border border-[#C8D3A8] bg-white px-3 py-2 text-sm" />
                  <select value={recForm.season} onChange={(e) => setRecForm((p) => ({ ...p, season: e.target.value }))} className="rounded-lg border border-[#C8D3A8] bg-white px-3 py-2 text-sm">
                    <option>Kharif</option><option>Rabi</option><option>Annual</option>
                  </select>
                  <input type="number" step="0.1" min="0.1" placeholder="Area (Ha)" value={recForm.areaHa} onChange={(e) => setRecForm((p) => ({ ...p, areaHa: e.target.value }))} className="rounded-lg border border-[#C8D3A8] bg-white px-3 py-2 text-sm" />
                  <button type="submit" className="rounded-lg bg-[#4F7F2B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3E6621]">
                    Recommend Schemes
                  </button>
                </div>
              </form>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {(recs.length > 0 ? recs : schemes).map((sch) => (
                  <article key={sch.id} className="rounded-xl border border-[#C8D3A8] bg-white p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="rounded bg-[#F5E9B5] px-2 py-0.5 text-[10px] font-bold uppercase text-[#24451F]">{sch.scope} Scheme</span>
                        <h3 className="mt-1.5 text-base font-bold text-[#24451F]">{sch.name}</h3>
                      </div>
                      {sch.fit && <Badge status={sch.fit === 'Strong Match' ? 'Approved' : 'Under Review'} />}
                    </div>
                    <p className="text-xs text-[#24451F]"><strong>Premium:</strong> {sch.premiumDetails}</p>
                    <p className="text-xs text-[#4D6648]"><strong>Coverage:</strong> {sch.coverage}</p>
                    <p className="text-xs text-[#4D6648]"><strong>Status:</strong> {sch.validity}</p>
                    {sch.estimatedReference && (
                      <div className="rounded-lg bg-[#F5E9B5] px-3 py-2 text-xs text-[#24451F]">
                        Cap Estimate ({sch.estimatedReference.season} {sch.estimatedReference.capRate}%): <strong>₹{sch.estimatedReference.estCapPremium.toLocaleString('en-IN')}</strong> on ref Sum Insured ₹{sch.estimatedReference.estSumInsured.toLocaleString('en-IN')}.
                      </div>
                    )}
                    <a href={sch.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-[#4F7F2B] hover:underline">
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
              <h1 className="text-2xl font-bold text-[#24451F]">Insurance Applications, Policies & Claims</h1>

              {canModifyFarms && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <form onSubmit={handleApplyInsurance} className="rounded-xl border border-[#C8D3A8] bg-white p-5 space-y-3">
                    <h2 className="text-base font-bold text-[#24451F]">Initiate Insurance Application</h2>
                    <select required value={appForm.farmId} onChange={(e) => setAppForm((p) => ({ ...p, farmId: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] bg-white px-3 py-2 text-sm">
                      {(data?.farms || []).map((f) => <option key={f.id} value={f.id}>{f.name} ({f.crop}, {f.areaHa} Ha)</option>)}
                    </select>
                    <select value={appForm.schemeCode} onChange={(e) => setAppForm((p) => ({ ...p, schemeCode: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] bg-white px-3 py-2 text-sm">
                      <option value="PMFBY">PMFBY</option>
                      <option value="RWBCIS">RWBCIS</option>
                    </select>
                    <input placeholder="Supporting Document Name (e.g. Sowing_Cert.pdf)" value={appForm.documentName} onChange={(e) => setAppForm((p) => ({ ...p, documentName: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                    <button type="submit" className="rounded-lg bg-[#4F7F2B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3E6621]">
                      Submit Application
                    </button>
                  </form>

                  <form onSubmit={handleSubmitClaim} className="rounded-xl border border-[#C8D3A8] bg-white p-5 space-y-3">
                    <h2 className="text-base font-bold text-[#24451F]">Register Crop Loss Claim</h2>
                    <select required value={claimForm.policyId} onChange={(e) => setClaimForm((p) => ({ ...p, policyId: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] bg-white px-3 py-2 text-sm">
                      {(data?.policies || []).length === 0 ? <option value="">No active policies</option> : data.policies.map((pol) => <option key={pol.id} value={pol.id}>{pol.id} ({pol.crop})</option>)}
                    </select>
                    <div className="grid grid-cols-2 gap-2.5">
                      <input required placeholder="Cause (e.g. Hailstorm)" value={claimForm.cause} onChange={(e) => setClaimForm((p) => ({ ...p, cause: e.target.value }))} className="rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                      <input required type="date" value={claimForm.lossDate} onChange={(e) => setClaimForm((p) => ({ ...p, lossDate: e.target.value }))} className="rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                    </div>
                    <textarea required rows={2} placeholder="Damage description..." value={claimForm.description} onChange={(e) => setClaimForm((p) => ({ ...p, description: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                    <button type="submit" disabled={!(data?.policies || []).length} className="rounded-lg bg-[#4F7F2B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3E6621] disabled:opacity-50">
                      Submit Claim
                    </button>
                  </form>
                </div>
              )}

              <div className="rounded-xl border border-[#C8D3A8] bg-white p-5 space-y-3">
                <h2 className="text-base font-bold text-[#24451F]">My Applications & Policies</h2>
                <div className="overflow-x-auto portal-scroll">
                  <table className="w-full text-left text-xs min-w-[600px]">
                    <thead>
                      <tr className="border-b border-[#A9B77B] bg-[#F5E9B5] text-[#24451F] uppercase">
                        <th className="p-2.5">App ID</th><th className="p-2.5">Scheme</th><th className="p-2.5">Crop</th><th className="p-2.5">Area</th><th className="p-2.5">Farmer Cap</th><th className="p-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E9EFDA]">
                      {(data?.applications || []).map((a) => (
                        <tr key={a.id} className="odd:bg-white even:bg-[#FFF8E5]/60">
                          <td className="p-2.5 font-bold text-[#24451F]">{a.id}</td>
                          <td className="p-2.5">{a.schemeCode}</td>
                          <td className="p-2.5">{a.crop}</td>
                          <td className="p-2.5">{a.areaHa} Ha</td>
                          <td className="p-2.5">₹{a.farmerPremiumCap?.toLocaleString('en-IN')}</td>
                          <td className="p-2.5"><Badge status={a.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-xl border border-[#C8D3A8] bg-white p-5 space-y-3">
                <h2 className="text-base font-bold text-[#24451F]">My Claims</h2>
                {(data?.claims || []).length === 0 ? (
                  <p className="text-xs text-[#4D6648]">No claims submitted yet.</p>
                ) : (
                  <div className="space-y-2.5">
                    {data.claims.map((c) => (
                      <div key={c.id} className="rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-3.5 text-xs flex flex-wrap justify-between gap-2">
                        <div>
                          <p className="font-bold text-[#24451F]">{c.id} • {c.crop} ({c.cause})</p>
                          <p className="text-[#4D6648]">{c.description} {c.decisionNotes ? `— Decision: ${c.decisionNotes}` : ''}</p>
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
              <h1 className="text-2xl font-bold text-[#24451F]">Grievances & Support</h1>
              <form onSubmit={handleSubmitGrievance} className="rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-3 max-w-2xl">
                <h2 className="text-base font-bold text-[#24451F]">Submit New Grievance</h2>
                <select value={grvForm.category} onChange={(e) => setGrvForm((p) => ({ ...p, category: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] bg-white px-3 py-2 text-sm">
                  <option>General Query</option>
                  <option>Document Verification Delay</option>
                  <option>Claim Delay</option>
                  <option>Premium Discrepancy</option>
                </select>
                <input required placeholder="Subject" value={grvForm.subject} onChange={(e) => setGrvForm((p) => ({ ...p, subject: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                <textarea required rows={3} placeholder="Describe your grievance..." value={grvForm.description} onChange={(e) => setGrvForm((p) => ({ ...p, description: e.target.value }))} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2 text-sm" />
                <button type="submit" className="rounded-lg bg-[#4F7F2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3E6621]">
                  Submit Grievance
                </button>
              </form>

              <div className="space-y-3">
                {(data?.grievances || []).map((g) => (
                  <div key={g.id} className="rounded-xl border border-[#C8D3A8] bg-white p-4 text-sm flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="font-bold text-[#24451F]">{g.id}: {g.subject}</p>
                      <p className="text-xs text-[#4D6648]">{g.category} • {g.description}</p>
                      {g.response && <p className="mt-1.5 text-xs font-medium text-[#4F7F2B]">Admin Response: {g.response}</p>}
                    </div>
                    <Badge status={g.status} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </PortalLayout>
  );
}
