import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Calculator,
  RotateCcw,
  Printer,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  CloudSun,
  ShieldCheck,
  Search,
  Info,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { OfficialSourceNotice } from '../components/OfficialLinkNotice';
import { GlideTabs } from '../components/MotionPrimitives';
import {
  FarmerPictogram,
  VoiceSpeakButton,
} from '../components/VisualAssist';
import { STATUTORY_SEASONS, INDIAN_STATES } from '../data/calculatorData';
import { STATE_SCHEME_AVAILABILITY } from '../data/rwbcisData';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function PremiumCalculatorPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialScheme = searchParams.get('scheme') === 'RWBCIS' ? 'RWBCIS' : 'PMFBY';
  const [activeScheme, setActiveScheme] = useState(initialScheme);

  // PMFBY Calculator State (unchanged logic)
  const [pmfbyForm, setPmfbyForm] = useState({
    season: 'Kharif',
    state: 'Madhya Pradesh',
    sumInsuredPerHa: '',
    area: '',
  });
  const [pmfbyErrors, setPmfbyErrors] = useState({});
  const [pmfbyResult, setPmfbyResult] = useState(null);

  // Separate RWBCIS Calculator State (Para 13 base cap + Para 5.2.1 optional add-on cover)
  const [rwForm, setRwForm] = useState({
    state: 'Himachal Pradesh',
    district: '',
    blockRua: '',
    crop: '',
    season: 'Kharif',
    year: '2026-27',
    sumInsuredPerHa: '',
    area: '',
    addOnRatePct: '',
  });
  const [rwErrors, setRwErrors] = useState({});
  const [rwResult, setRwResult] = useState(null);

  // Unified Scheme Discovery State
  const [discForm, setDiscForm] = useState({
    state: 'Himachal Pradesh',
    district: '',
    crop: '',
    season: 'Kharif',
    year: '2026-27',
  });
  const [discResult, setDiscResult] = useState(null);

  const switchScheme = (scheme) => {
    setActiveScheme(scheme);
    setSearchParams(scheme === 'RWBCIS' ? { scheme: 'RWBCIS' } : {});
  };

  // PMFBY submit (preserved exact statutory formula)
  const pmfbySeason = STATUTORY_SEASONS.find((s) => s.id === pmfbyForm.season) || STATUTORY_SEASONS[0];
  const handlePmfbySubmit = (e) => {
    e.preventDefault();
    const next = {};
    const si = Number(pmfbyForm.sumInsuredPerHa);
    const areaHa = Number(pmfbyForm.area);
    if (!pmfbyForm.sumInsuredPerHa.trim() || Number.isNaN(si) || si <= 0) {
      next.sumInsuredPerHa = 'Enter the notified Sum Insured per hectare (greater than ₹0).';
    }
    if (!pmfbyForm.area.trim() || Number.isNaN(areaHa) || areaHa <= 0) {
      next.area = 'Enter a valid insured land area greater than 0 hectares.';
    }
    setPmfbyErrors(next);
    if (Object.keys(next).length > 0) return;

    const totalSumInsured = Math.round(si * areaHa);
    const maxFarmerRate = pmfbySeason.maxFarmerRate;
    const maxFarmerPremium = Math.round((totalSumInsured * maxFarmerRate) / 100);
    setPmfbyResult({
      seasonLabel: pmfbySeason.label,
      state: pmfbyForm.state,
      sumInsuredPerHa: si,
      areaHa,
      totalSumInsured,
      maxFarmerRate,
      maxFarmerPremium,
    });
  };

  // RWBCIS submit (distinct base cap + optional Para 5.2.1 add-on notional premium)
  const rwSeason = STATUTORY_SEASONS.find((s) => s.id === rwForm.season) || STATUTORY_SEASONS[0];
  const rwStateInfo = STATE_SCHEME_AVAILABILITY.find((s) => s.state === rwForm.state);
  const handleRwSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!rwForm.crop.trim()) next.crop = 'Enter the notified crop name.';
    const si = Number(rwForm.sumInsuredPerHa);
    const areaHa = Number(rwForm.area);
    if (!rwForm.sumInsuredPerHa.trim() || Number.isNaN(si) || si <= 0) {
      next.sumInsuredPerHa = 'Enter the notified Sum Insured per hectare from your state term sheet.';
    }
    if (!rwForm.area.trim() || Number.isNaN(areaHa) || areaHa <= 0) {
      next.area = 'Enter a valid insured area in hectares.';
    }
    const addOnPct = rwForm.addOnRatePct.trim() === '' ? 0 : Number(rwForm.addOnRatePct);
    if (Number.isNaN(addOnPct) || addOnPct < 0 || addOnPct > 30) {
      next.addOnRatePct = 'Optional add-on rate must be between 0% and 30%.';
    }
    setRwErrors(next);
    if (Object.keys(next).length > 0) return;

    const totalSumInsured = Math.round(si * areaHa);
    const baseCapRate = rwSeason.maxFarmerRate;
    const baseFarmerCap = Math.round((totalSumInsured * baseCapRate) / 100);
    const addOnPremium = Math.round((totalSumInsured * addOnPct) / 100);
    const totalFarmerIndicative = baseFarmerCap + addOnPremium;

    setRwResult({
      state: rwForm.state,
      district: rwForm.district || 'Not specified',
      blockRua: rwForm.blockRua || 'Not specified',
      crop: rwForm.crop,
      season: rwForm.season,
      year: rwForm.year,
      areaHa,
      totalSumInsured,
      baseCapRate,
      baseFarmerCap,
      addOnPct,
      addOnPremium,
      totalFarmerIndicative,
      notificationStatus: rwStateInfo?.rwbcis || 'Notification Data Unavailable',
    });
  };

  // Unified Scheme Discovery handler
  const handleDiscoverySubmit = (e) => {
    e.preventDefault();
    const match = STATE_SCHEME_AVAILABILITY.find((s) => s.state === discForm.state);
    setDiscResult({
      ...discForm,
      pmfbyStatus: match?.pmfby || 'Verify on pmfby.gov.in',
      rwbcisStatus: match?.rwbcis || 'Notification Data Unavailable',
      note: match?.note || 'Verify active district and crop-level notification status directly on the official portal.',
    });
  };

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Farmer Corner', to: '/farmer-corner' }, { label: 'Premium Calculator & Scheme Discovery' }]} />

      <section className="border-b border-[#204B37]/15 bg-[#FFFFFF] text-[#204B37] py-12 sm:py-16">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <FarmerPictogram kind="coins" size="sm" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
                Unified PMFBY & RWBCIS Tools
              </p>
            </div>
            <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight">
              Insurance Premium Calculator
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#204B37]/70">
              Select either <strong>PMFBY</strong> (yield-based) or <strong>RWBCIS</strong>{' '}
              (weather-index-based) below, or check which scheme is applicable for your state,
              district, crop, and season.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <VoiceSpeakButton
              textEn="Insurance Premium Calculator. Choose PMFBY for yield-based insurance or RWBCIS for weather-based insurance. Farmers pay at most 2 percent for Kharif, 1.5 percent for Rabi, and 5 percent for commercial crops."
              textHi="बीमा प्रीमियम कैलकुलेटर। उपज आधारित बीमा के लिए पीएमएफबीवाई और मौसम आधारित बीमा के लिए आरडब्ल्यूबीसीआईएस चुनें। किसान खरीफ में अधिकतम 2 प्रतिशत, रबी में 1.5 प्रतिशत और व्यावसायिक फसलों में 5 प्रतिशत प्रीमियम देते हैं।"
            />
            <a
              href={OFFICIAL_LINKS.premiumCalculator}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183829] shrink-0"
            >
              <span>Official Live Calculator</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <div className="portal-container py-10 space-y-8">
        {/* Visual Yield vs Weather Toggle Cues */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => switchScheme('PMFBY')}
            className={`flex items-center gap-3.5 rounded-sm border p-4 text-left transition-colors cursor-pointer ${
              activeScheme === 'PMFBY'
                ? 'border-[#204B37] bg-[#B8CEB5]/50'
                : 'border-[#C9D8C7] bg-[#FFFFFF] hover:bg-[#FFFFFF]'
            }`}
          >
            <FarmerPictogram kind="shield" size="md" />
            <div>
              <p className="text-sm font-bold text-[#204B37]">PMFBY — Yield Based</p>
              <p className="text-xs text-[#204B37]/70">Crop loss measured by harvest yield check</p>
            </div>
          </button>
          <button
            type="button"
            onClick={() => switchScheme('RWBCIS')}
            className={`flex items-center gap-3.5 rounded-sm border p-4 text-left transition-colors cursor-pointer ${
              activeScheme === 'RWBCIS'
                ? 'border-[#204B37] bg-[#B8CEB5]/50'
                : 'border-[#C9D8C7] bg-[#FFFFFF] hover:bg-[#FFFFFF]'
            }`}
          >
            <FarmerPictogram kind="weather" size="md" />
            <div>
              <p className="text-sm font-bold text-[#204B37]">RWBCIS — Weather Based</p>
              <p className="text-xs text-[#204B37]/70">Rain, heat & wind measured at weather station</p>
            </div>
          </button>
        </div>

        {/* Scheme Selector Toggle (Tab Pill Glide) */}
        <GlideTabs
          variant="segmented"
          ariaLabel="Select insurance scheme calculator"
          value={activeScheme}
          onChange={switchScheme}
          items={[
            { id: 'PMFBY', label: 'PMFBY', icon: ShieldCheck },
            { id: 'RWBCIS', label: 'RWBCIS', icon: CloudSun },
          ]}
        />

        {/* 1. PMFBY CALCULATOR (PRESERVED UNCHANGED) */}
        {activeScheme === 'PMFBY' && (
          <div className="space-y-6">
            <OfficialSourceNotice
              message={
                <>
                  District- and crop-specific <strong>notified Sum Insured</strong> and{' '}
                  <strong>actuarial rates</strong> are published per season by each State
                  Government. For exact official quotations by village, block, and crop, launch the{' '}
                  <a href={OFFICIAL_LINKS.premiumCalculator} target="_blank" rel="noopener noreferrer" className="font-bold underline text-[#204B37]">
                    Official PMFBY Premium Calculator
                  </a>
                  .
                </>
              }
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form onSubmit={handlePmfbySubmit} noValidate className="lg:col-span-7 rounded-sm border border-[#C9D8C7] bg-white p-6 space-y-5">
                <h2 className="text-lg font-bold text-[#204B37] flex items-center gap-2 border-b border-[#C9D8C7]/60 pb-3">
                  <Calculator className="w-5 h-5 text-[#204B37]" />
                  PMFBY Maximum Farmer Share Calculator (Yield-Based)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="calc-season" className="block text-sm font-semibold text-[#204B37] mb-1">Crop Season / Category *</label>
                    <select id="calc-season" value={pmfbyForm.season} onChange={(e) => setPmfbyForm((p) => ({ ...p, season: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm">
                      {STATUTORY_SEASONS.map((s) => <option key={s.id} value={s.id}>{s.id} — Max {s.maxFarmerRate}%</option>)}
                    </select>
                    <p className="mt-1 text-xs text-[#204B37]/70">{pmfbySeason.note}</p>
                  </div>
                  <div>
                    <label htmlFor="calc-state" className="block text-sm font-semibold text-[#204B37] mb-1">State / UT</label>
                    <select id="calc-state" value={pmfbyForm.state} onChange={(e) => setPmfbyForm((p) => ({ ...p, state: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm">
                      {INDIAN_STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="calc-si" className="block text-sm font-semibold text-[#204B37] mb-1">Notified Sum Insured (₹/Ha) *</label>
                    <input id="calc-si" type="number" min="1" value={pmfbyForm.sumInsuredPerHa} onChange={(e) => { setPmfbyForm((p) => ({ ...p, sumInsuredPerHa: e.target.value })); setPmfbyErrors((er) => ({ ...er, sumInsuredPerHa: undefined })); }} placeholder="Enter official notified amount" className="w-full rounded-sm border border-[#C9D8C7] px-3 py-2.5 text-sm" />
                    {pmfbyErrors.sumInsuredPerHa && <p className="mt-1 text-xs text-[#5E2135] flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5 text-[#792E46]" />{pmfbyErrors.sumInsuredPerHa}</p>}
                  </div>
                  <div>
                    <label htmlFor="calc-area" className="block text-sm font-semibold text-[#204B37] mb-1">Insured Area (Hectares) *</label>
                    <input id="calc-area" type="number" min="0.01" step="0.01" value={pmfbyForm.area} onChange={(e) => { setPmfbyForm((p) => ({ ...p, area: e.target.value })); setPmfbyErrors((er) => ({ ...er, area: undefined })); }} placeholder="e.g. 1.50" className="w-full rounded-sm border border-[#C9D8C7] px-3 py-2.5 text-sm" />
                    {pmfbyErrors.area && <p className="mt-1 text-xs text-[#5E2135] flex items-center gap-1"><AlertCircle className="w-3.5 h-3.5 text-[#792E46]" />{pmfbyErrors.area}</p>}
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button type="submit" className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]">
                    <Calculator className="w-4 h-4" /><span>Calculate PMFBY Share</span>
                  </button>
                  <button type="button" onClick={() => { setPmfbyForm({ season: 'Kharif', state: 'Madhya Pradesh', sumInsuredPerHa: '', area: '' }); setPmfbyErrors({}); setPmfbyResult(null); }} className="inline-flex items-center gap-1.5 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#204B37] hover:bg-[#FFFFFF]">
                    <RotateCcw className="w-4 h-4" /><span>Reset</span>
                  </button>
                </div>
              </form>

              <div className="lg:col-span-5 rounded-sm border border-[#C9D8C7] bg-white overflow-hidden">
                <div className="border-b border-[#C9D8C7] bg-[#FFFFFF] px-5 py-4 flex items-center justify-between">
                  <h2 className="text-base font-bold text-[#204B37]">PMFBY Summary</h2>
                  <span className="rounded bg-[#B8CEB5] border border-[#C9D8C7] px-2 py-0.5 text-[11px] font-bold text-[#204B37]">Statutory Cap</span>
                </div>
                <div className="p-5">
                  {!pmfbyResult ? (
                    <p className="py-10 text-center text-xs text-[#204B37]/70">Enter notified Sum Insured and area to compute maximum farmer premium under PMFBY.</p>
                  ) : (
                    <div className="space-y-4">
                      <div className="rounded-sm bg-[#FFFFFF] p-4 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-semibold uppercase text-[#204B37]">Max Farmer Share</p>
                          <p className="text-3xl font-bold text-[#204B37] tabular-nums">₹{pmfbyResult.maxFarmerPremium.toLocaleString('en-IN')}</p>
                        </div>
                        <CheckCircle2 className="w-8 h-8 text-[#204B37]" />
                      </div>
                      <dl className="divide-y divide-[#C9D8C7]/50 text-sm">
                        <div className="flex justify-between py-2"><dt className="text-[#204B37]/70">Total Sum Insured</dt><dd className="font-bold">₹{pmfbyResult.totalSumInsured.toLocaleString('en-IN')}</dd></div>
                        <div className="flex justify-between py-2"><dt className="text-[#204B37]/70">Statutory Max Rate</dt><dd className="font-semibold text-[#204B37]">{pmfbyResult.maxFarmerRate}%</dd></div>
                        <div className="flex justify-between py-2"><dt className="text-[#204B37]/70">Government Subsidy</dt><dd className="text-xs font-medium text-[#204B37]/70">Actuarial balance (Verify on portal)</dd></div>
                      </dl>
                      <button type="button" onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 rounded-sm border border-[#C9D8C7] px-3.5 py-2 text-xs font-semibold text-[#204B37] hover:bg-[#FFFFFF]">
                        <Printer className="w-3.5 h-3.5" /> Print
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. SEPARATE RWBCIS CALCULATOR */}
        {activeScheme === 'RWBCIS' && (
          <div className="space-y-6">
            <OfficialSourceNotice
              message={
                <>
                  <strong>RWBCIS Rules (Para 13 & 5.2.1):</strong> Base farmer premium shares follow
                  the uniform caps (2% Kharif, 1.5% Rabi, 5% Annual Commercial/Horticultural). If
                  your State notifies an optional <strong>Add-on Cover</strong> (hailstorm,
                  cloudburst, high wind speed), that notional premium is borne separately by the
                  willing farmer unless the State provides extra subsidy. Actual RUA term-sheet
                  actuarial rates are not published in an open API—enter your notified Sum Insured
                  for an <strong>indicative estimate only</strong>.
                </>
              }
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form onSubmit={handleRwSubmit} noValidate className="lg:col-span-7 rounded-sm border border-[#C9D8C7] bg-white p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C9D8C7]/60 pb-3">
                  <h2 className="text-lg font-bold text-[#204B37] flex items-center gap-2">
                    <CloudSun className="w-5 h-5 text-[#204B37]" />
                    RWBCIS Premium Estimator (Weather-Based)
                  </h2>
                  <Link to="/rwbcis" className="text-xs font-bold text-[#204B37] hover:underline">Read RWBCIS Rules →</Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rw-state" className="block text-sm font-semibold text-[#204B37] mb-1">State / UT *</label>
                    <select id="rw-state" value={rwForm.state} onChange={(e) => setRwForm((p) => ({ ...p, state: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm">
                      {INDIAN_STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="rw-district" className="block text-sm font-semibold text-[#204B37] mb-1">District</label>
                    <input id="rw-district" type="text" value={rwForm.district} onChange={(e) => setRwForm((p) => ({ ...p, district: e.target.value }))} placeholder="Enter district" className="w-full rounded-sm border border-[#C9D8C7] px-3 py-2.5 text-sm" />
                  </div>
                  <div>
                    <label htmlFor="rw-rua" className="block text-sm font-semibold text-[#204B37] mb-1">Block / Insurance Unit (RUA)</label>
                    <input id="rw-rua" type="text" value={rwForm.blockRua} onChange={(e) => setRwForm((p) => ({ ...p, blockRua: e.target.value }))} placeholder="e.g. Block / Taluka / Revenue Circle" className="w-full rounded-sm border border-[#C9D8C7] px-3 py-2.5 text-sm" />
                  </div>
                  <div>
                    <label htmlFor="rw-crop" className="block text-sm font-semibold text-[#204B37] mb-1">Notified Crop *</label>
                    <input id="rw-crop" type="text" value={rwForm.crop} onChange={(e) => { setRwForm((p) => ({ ...p, crop: e.target.value })); setRwErrors((er) => ({ ...er, crop: undefined })); }} placeholder="e.g. Apple, Citrus, Paddy" className="w-full rounded-sm border border-[#C9D8C7] px-3 py-2.5 text-sm" />
                    {rwErrors.crop && <p className="mt-1 text-xs text-[#5E2135]">{rwErrors.crop}</p>}
                  </div>
                  <div>
                    <label htmlFor="rw-season" className="block text-sm font-semibold text-[#204B37] mb-1">Season *</label>
                    <select id="rw-season" value={rwForm.season} onChange={(e) => setRwForm((p) => ({ ...p, season: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm">
                      {STATUTORY_SEASONS.map((s) => <option key={s.id} value={s.id}>{s.id} — Base Cap {s.maxFarmerRate}%</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="rw-year" className="block text-sm font-semibold text-[#204B37] mb-1">Year</label>
                    <select id="rw-year" value={rwForm.year} onChange={(e) => setRwForm((p) => ({ ...p, year: e.target.value }))} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm">
                      <option>2026-27</option><option>2025-26</option><option>2024-25</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="rw-si" className="block text-sm font-semibold text-[#204B37] mb-1">Notified Sum Insured (₹/Ha) *</label>
                    <input id="rw-si" type="number" min="1" value={rwForm.sumInsuredPerHa} onChange={(e) => { setRwForm((p) => ({ ...p, sumInsuredPerHa: e.target.value })); setRwErrors((er) => ({ ...er, sumInsuredPerHa: undefined })); }} placeholder="From state term sheet" className="w-full rounded-sm border border-[#C9D8C7] px-3 py-2.5 text-sm" />
                    {rwErrors.sumInsuredPerHa && <p className="mt-1 text-xs text-[#5E2135]">{rwErrors.sumInsuredPerHa}</p>}
                  </div>
                  <div>
                    <label htmlFor="rw-area" className="block text-sm font-semibold text-[#204B37] mb-1">Insured Area (Hectares) *</label>
                    <input id="rw-area" type="number" min="0.01" step="0.01" value={rwForm.area} onChange={(e) => { setRwForm((p) => ({ ...p, area: e.target.value })); setRwErrors((er) => ({ ...er, area: undefined })); }} placeholder="e.g. 1.00" className="w-full rounded-sm border border-[#C9D8C7] px-3 py-2.5 text-sm" />
                    {rwErrors.area && <p className="mt-1 text-xs text-[#5E2135]">{rwErrors.area}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="rw-addon" className="block text-sm font-semibold text-[#204B37] mb-1">
                      Optional Add-on Cover Rate % (Para 5.2.1 — Hailstorm/Cloudburst/Wind, leave blank if none)
                    </label>
                    <input id="rw-addon" type="number" min="0" max="30" step="0.1" value={rwForm.addOnRatePct} onChange={(e) => { setRwForm((p) => ({ ...p, addOnRatePct: e.target.value })); setRwErrors((er) => ({ ...er, addOnRatePct: undefined })); }} placeholder="Enter notified optional add-on % if applicable" className="w-full rounded-sm border border-[#C9D8C7] px-3 py-2.5 text-sm" />
                    {rwErrors.addOnRatePct && <p className="mt-1 text-xs text-[#5E2135]">{rwErrors.addOnRatePct}</p>}
                  </div>
                </div>

                {/* Inline State Notification Availability */}
                <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3.5 py-2.5 text-xs text-[#204B37] flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#204B37] shrink-0 mt-0.5" />
                  <span>
                    <strong>{rwForm.state} RWBCIS Status:</strong>{' '}
                    {rwStateInfo?.rwbcis || 'Notification Data Unavailable'}. Confirm whether{' '}
                    <strong>{rwForm.crop || 'your crop'}</strong> is notified in your RUA on{' '}
                    <a href={OFFICIAL_LINKS.premiumCalculator} target="_blank" rel="noopener noreferrer" className="font-semibold underline text-[#204B37]">
                      pmfby.gov.in/premiumCalculator
                    </a>
                    .
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button type="submit" className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]">
                    <Calculator className="w-4 h-4" /><span>Calculate Indicative RWBCIS Estimate</span>
                  </button>
                  <button type="button" onClick={() => { setRwForm({ state: 'Himachal Pradesh', district: '', blockRua: '', crop: '', season: 'Kharif', year: '2026-27', sumInsuredPerHa: '', area: '', addOnRatePct: '' }); setRwErrors({}); setRwResult(null); }} className="inline-flex items-center gap-1.5 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#204B37] hover:bg-[#FFFFFF]">
                    <RotateCcw className="w-4 h-4" /><span>Reset</span>
                  </button>
                </div>
              </form>

              <div className="lg:col-span-5 rounded-sm border border-[#C9D8C7] bg-white overflow-hidden">
                <div className="border-b border-[#C9D8C7] bg-[#FFFFFF] px-5 py-4 flex items-center justify-between">
                  <h2 className="text-base font-bold text-[#204B37]">RWBCIS Indicative Estimate</h2>
                  <span className="rounded bg-[#B8CEB5] px-2 py-0.5 text-[11px] font-bold text-[#204B37]">Not Official Quote</span>
                </div>
                <div className="p-5">
                  {!rwResult ? (
                    <p className="py-10 text-center text-xs text-[#204B37]/70">
                      Enter your state-notified Sum Insured, crop, area, and optional add-on rate to calculate an indicative RWBCIS estimate.
                    </p>
                  ) : (
                    <div className="space-y-4">
                      <div className="rounded-sm bg-[#FFFFFF] p-4">
                        <p className="text-xs font-semibold uppercase text-[#204B37]">Indicative Total Farmer Payable</p>
                        <p className="text-3xl font-bold text-[#204B37] tabular-nums">₹{rwResult.totalFarmerIndicative.toLocaleString('en-IN')}</p>
                        <p className="text-[11px] text-[#204B37]/70 mt-1">Verify final amount against official RUA notification before enrollment.</p>
                      </div>
                      <dl className="divide-y divide-[#C9D8C7]/50 text-sm">
                        <div className="flex justify-between py-2"><dt className="text-[#204B37]/70">Crop / Season</dt><dd className="font-semibold text-[#204B37]">{rwResult.crop} ({rwResult.season} {rwResult.year})</dd></div>
                        <div className="flex justify-between py-2"><dt className="text-[#204B37]/70">RUA / District</dt><dd className="font-semibold text-[#204B37]">{rwResult.blockRua}, {rwResult.district}</dd></div>
                        <div className="flex justify-between py-2"><dt className="text-[#204B37]/70">Total Sum Insured</dt><dd className="font-bold">₹{rwResult.totalSumInsured.toLocaleString('en-IN')}</dd></div>
                        <div className="flex justify-between py-2"><dt className="text-[#204B37]/70">Base Cap Share ({rwResult.baseCapRate}%)</dt><dd className="font-semibold text-[#204B37]">₹{rwResult.baseFarmerCap.toLocaleString('en-IN')}</dd></div>
                        <div className="flex justify-between py-2"><dt className="text-[#204B37]/70">Optional Add-on ({rwResult.addOnPct}%)</dt><dd className="font-semibold text-[#204B37]">₹{rwResult.addOnPremium.toLocaleString('en-IN')}</dd></div>
                        <div className="flex justify-between py-2"><dt className="text-[#204B37]/70">Notification Status</dt><dd className="text-xs font-semibold text-right max-w-[160px]">{rwResult.notificationStatus}</dd></div>
                      </dl>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 rounded-sm border border-[#C9D8C7] px-3.5 py-2 text-xs font-semibold text-[#204B37] hover:bg-[#FFFFFF]">
                          <Printer className="w-3.5 h-3.5" /> Print
                        </button>
                        <a href={OFFICIAL_LINKS.rwbcisGuidelinesPdf} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-sm bg-[#204B37] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#183829]">
                          <span>RWBCIS Guidelines</span> <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. UNIFIED SCHEME DISCOVERY SYSTEM (PMFBY + RWBCIS) */}
        <section id="discovery" className="scroll-mt-32 rounded-sm border border-[#C9D8C7] bg-white p-6 space-y-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
              Scheme Discovery Checker
            </p>
            <h2 className="mt-1 font-serif-editorial text-2xl font-normal text-[#204B37]">
              Check PMFBY & RWBCIS Applicability
            </h2>
            <p className="text-sm text-[#204B37]/70">
              Enter your location and crop details to compare both schemes transparently. Where
              district-level notifications aren't published in an open feed, availability is marked
              explicitly rather than assumed.
            </p>
          </div>

          <form onSubmit={handleDiscoverySubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <select value={discForm.state} onChange={(e) => setDiscForm((p) => ({ ...p, state: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3 py-2.5 text-sm">
              {INDIAN_STATES.map((st) => <option key={st} value={st}>{st}</option>)}
            </select>
            <input placeholder="District" value={discForm.district} onChange={(e) => setDiscForm((p) => ({ ...p, district: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3 py-2.5 text-sm" />
            <input placeholder="Crop (e.g. Paddy, Apple)" value={discForm.crop} onChange={(e) => setDiscForm((p) => ({ ...p, crop: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3 py-2.5 text-sm" />
            <select value={discForm.season} onChange={(e) => setDiscForm((p) => ({ ...p, season: e.target.value }))} className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3 py-2.5 text-sm">
              <option>Kharif</option><option>Rabi</option><option>Annual</option>
            </select>
            <button type="submit" className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]">
              <Search className="w-4 h-4" /><span>Check Schemes</span>
            </button>
          </form>

          {discResult && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-5 space-y-2">
                <span className="inline-flex rounded bg-[#B8CEB5] px-2 py-0.5 text-[11px] font-bold text-[#204B37]">PMFBY (Yield-Based)</span>
                <p className="text-base font-bold text-[#204B37]">{discResult.pmfbyStatus}</p>
                <p className="text-xs text-[#204B37]">State: {discResult.state} • {discResult.district || 'All districts'} • {discResult.crop || 'Notified crops'} ({discResult.season} {discResult.year})</p>
                <p className="text-xs text-[#204B37]/70">{discResult.note}</p>
                <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
                  <Link to="/about" className="text-[#204B37] hover:underline">PMFBY Details</Link>
                  <a href={OFFICIAL_LINKS.farmerCorner} target="_blank" rel="noopener noreferrer" className="text-[#204B37] hover:underline inline-flex items-center gap-1">Enroll Officially <ExternalLink className="w-3 h-3" /></a>
                </div>
              </div>

              <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-5 space-y-2">
                <span className="inline-flex rounded bg-[#B8CEB5] px-2 py-0.5 text-[11px] font-bold text-[#204B37]">RWBCIS (Weather-Based)</span>
                <p className="text-base font-bold text-[#204B37]">{discResult.rwbcisStatus}</p>
                <p className="text-xs text-[#204B37]">State: {discResult.state} • {discResult.district || 'All districts'} • {discResult.crop || 'Notified crops'} ({discResult.season} {discResult.year})</p>
                <p className="text-xs text-[#204B37]/70">District-level RUA term sheets are verified solely through official seasonal state notifications.</p>
                <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
                  <Link to="/rwbcis" className="text-[#204B37] hover:underline">RWBCIS Details</Link>
                  <a href={OFFICIAL_LINKS.rwbcisGuidelinesPdf} target="_blank" rel="noopener noreferrer" className="text-[#204B37] hover:underline inline-flex items-center gap-1">RWBCIS PDF <ExternalLink className="w-3 h-3" /></a>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
