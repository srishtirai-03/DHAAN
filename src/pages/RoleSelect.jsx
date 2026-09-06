import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';

/* ================================================================
   DHAAN — Role-Based Workspace Architecture Profile Selector
   ================================================================ */

export default function RoleSelect() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { lang, setLanguage } = useLanguage();
  const [selectedRole, setSelectedRole] = useState('tenant');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const roleData = {
    agent: {
      badge: 'Field Agent / Surveyor',
      heading: 'Cadre Authentication & Offline CCE Sync Desk',
      desc: 'You will be redirected to the Agent Terminal to download survey assignments and synchronize geo-fenced CCE harvest cuts.',
      icon: 'assignment_turned_in',
      demoUser: 'arjun_worker',
      demoPass: 'dhaan123',
    },
    tenant: {
      badge: 'Tenant Farmer',
      heading: 'Self-Certification Mode Enabled — No RoR Land Title Required',
      desc: 'You will be redirected to the PMFBY Tenant Sowing Affidavit submission step with instant OTP verification.',
      icon: 'handshake',
      demoUser: 'sunita_renter',
      demoPass: 'dhaan123',
    },
    landowner: {
      badge: 'Landowner Cultivator',
      heading: 'State Bhulekh RoR Registry Integration Ready',
      desc: 'You will be guided to link your Khasra parcels, verify bank Aadhaar seeding, and inspect tenant authorizations.',
      icon: 'agriculture',
      demoUser: 'ramesh_owner',
      demoPass: 'dhaan123',
    },
  };

  const handleContinue = async () => {
    setIsLoggingIn(true);
    const target = roleData[selectedRole];
    if (target) {
      await login(target.demoUser, target.demoPass);
      navigate('/farmer/dashboard');
    }
    setIsLoggingIn(false);
  };

  const meta = roleData[selectedRole];

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface min-h-screen flex flex-col antialiased">
      {/* ── Top Header ──────────────────────────── */}
      <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] pt-safe">
        <div className="h-20 px-4 sm:px-8 max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-on-primary">
              <svg className="w-7 h-7" viewBox="0 0 36 36" fill="currentColor">
                <path d="M18 34C18 34 16.5 24 9 20C1.5 16 2 4 2 4C2 4 13 4 18 13C23 4 34 4 34 4C34 4 34.5 16 27 20C19.5 24 18 34 18 34Z" fill="#cdeacc" />
                <path d="M18 34V15" stroke="#152d19" strokeLinecap="round" strokeWidth="2" />
              </svg>
            </div>
            <div className="flex flex-col min-w-0 justify-center">
              <div className="flex items-center gap-2">
                <span className="font-headline-sm text-xl font-bold text-primary-container leading-none">DHAAN</span>
                <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-fixed text-[11px] font-bold uppercase tracking-wider hidden sm:inline-block">PMFBY</span>
              </div>
              <span className="text-xs text-on-surface-variant truncate">Agri-Fintech &amp; PMFBY Portal</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLanguage(lang === 'en' ? 'hi' : 'en')}
              className="h-10 px-3 rounded-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface flex items-center gap-1.5 text-xs font-semibold transition-colors border border-border-light"
            >
              <span>🌐</span>
              <span>{lang === 'en' ? 'हिन्दी' : 'English'}</span>
            </button>
            <Link
              to="/login"
              className="h-10 px-4 rounded-lg bg-primary-container text-on-primary text-xs font-semibold flex items-center gap-1.5 hover:bg-primary transition-colors"
            >
              <span>Admin Desk</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ── Main Content ────────────────────────── */}
      <main className="flex flex-col relative w-full pt-24 pb-28 px-4 sm:px-8 max-w-7xl mx-auto min-h-screen">
        {/* Top Trust & Institutional Verification Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 bg-surface-container-low/60 rounded-xl px-4 py-2.5 border border-border-light">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
            <span className="text-[11px] text-primary-container uppercase tracking-wider font-bold">
              National Unified Agriculture Insurance Portal • PMFBY Telemetry Hub
            </span>
          </div>
          <div className="flex items-center gap-4 text-on-surface-variant text-xs">
            <div className="flex items-center gap-1.5 text-secondary font-semibold">
              <span>✓ MoA&amp;FW Certified 2024-25</span>
            </div>
            <span className="hidden sm:inline text-outline-variant">•</span>
            <div>
              <span>Kisan Sahayata: <strong className="text-primary-container">1800-180-1551</strong></span>
            </div>
          </div>
        </div>

        {/* Editorial Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              ROLE-BASED WORKSPACE ARCHITECTURE
            </div>
            <h1 className="font-headline-lg text-3xl sm:text-4xl text-primary-container font-serif font-bold tracking-tight">
              Select Your Agricultural Profile
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant mt-2 leading-relaxed">
              Continue to your tailored DHAAN workspace. Selecting the verified profile calibrates specialized PMFBY indemnity modules, GIS telemetry, and direct DBT settlement rails.
            </p>
          </div>

          {/* Quick Switcher Helper Pill */}
          <div className="flex items-center gap-1 bg-surface-container p-1 rounded-xl self-start md:self-auto border border-border-light">
            <span className="text-xs px-2 text-on-surface-variant font-medium">Language:</span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                lang === 'en' ? 'bg-white text-primary-container shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                lang === 'hi' ? 'bg-white text-primary-container shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        {/* ── Interactive 3-Column Roles Selection Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">

          {/* ROLE CARD 1: Field Agent */}
          <div
            onClick={() => setSelectedRole('agent')}
            className={`role-card relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 cursor-pointer border ${
              selectedRole === 'agent'
                ? 'bg-white border-primary-container shadow-xl ring-2 ring-primary-container/20'
                : 'bg-white border-border-light shadow-sm hover:shadow-md'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold">
                  🔍 Survey &amp; Inspection Desk
                </span>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    selectedRole === 'agent'
                      ? 'bg-primary-container text-white'
                      : 'bg-surface-container text-transparent'
                  }`}
                >
                  ✓
                </div>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-2xl text-secondary">
                  📋
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary-container leading-tight">Field Agent</h3>
                  <p className="text-xs text-on-surface-variant">क्षेत्रीय एजेंट / CSC VLE सर्वेक्षक</p>
                </div>
              </div>

              <p className="text-xs text-on-surface-variant mb-5 leading-relaxed">
                Designed for licensed ground adjusters, village-level entrepreneurs, and agriculture department field officers.
              </p>

              <div className="space-y-2.5 mb-6 text-xs text-on-surface">
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Offline geo-tagged crop evidence with tamper-proof coordinates</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Crop Cutting Experiment (CCE) data recorder &amp; yield estimation</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Satellite vegetation index vs ground discrepancy audits</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Expedited validation for localized natural calamity claims</span>
                </div>
              </div>

              <div className="bg-surface-container-low rounded-xl p-3.5 mb-6 border border-border-light text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-on-surface-variant uppercase font-bold">Input Credentials</span>
                  <span className="text-[11px] text-secondary font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" /> Active Desk
                  </span>
                </div>
                <div className="font-semibold text-primary-container">CSC VLE ID • District Cadre Code</div>
                <div className="text-[11px] text-on-surface-variant mt-1">Requires registered biometric or mPIN authentication</div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setSelectedRole('agent'); handleContinue(); }}
              className="w-full py-3 px-4 rounded-xl bg-primary-container hover:bg-primary text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <span>Continue as Field Agent</span>
              <span>→</span>
            </button>
          </div>

          {/* ROLE CARD 2: Tenant Farmer */}
          <div
            onClick={() => setSelectedRole('tenant')}
            className={`role-card relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 cursor-pointer border ${
              selectedRole === 'tenant'
                ? 'bg-white border-primary-container shadow-xl ring-2 ring-primary-container/20'
                : 'bg-white border-border-light shadow-sm hover:shadow-md'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed text-xs font-bold">
                  🤝 Inclusive PMFBY Coverage
                </span>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    selectedRole === 'tenant'
                      ? 'bg-primary-container text-white'
                      : 'bg-surface-container text-transparent'
                  }`}
                >
                  ✓
                </div>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-secondary-container text-on-secondary-fixed flex items-center justify-center text-2xl">
                  🌾
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-lg font-bold text-primary-container leading-tight">Tenant Farmer</h3>
                    <span className="bg-secondary text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">Popular</span>
                  </div>
                  <p className="text-xs text-on-surface-variant">बटाईदार / पट्टेदार / कौलदार किसान</p>
                </div>
              </div>

              <p className="text-xs text-on-surface-variant mb-5 leading-relaxed">
                Full indemnity rights without title deeds. File loss claims directly using sowing declarations or lease agreements.
              </p>

              <div className="space-y-2.5 mb-6 text-xs text-on-surface">
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>No title deed (RoR) mandate — register via tenancy affidavit</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Direct DBT payout straight into your Aadhaar-linked bank account</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>72-hour localized disaster reporting (unseasonal hail, inundation)</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Subsidized premium: 1.5% Rabi • 2.0% Kharif statutory cap</span>
                </div>
              </div>

              <div className="bg-surface-container-low rounded-xl p-3.5 mb-6 border border-border-light text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-on-surface-variant uppercase font-bold">Required Identifier</span>
                  <span className="text-[11px] text-secondary font-bold">Self-Attested OK</span>
                </div>
                <div className="font-semibold text-primary-container">Khasra Parcel Reference • Mobile Aadhaar</div>
                <div className="text-[11px] text-on-surface-variant mt-1">Tenant agreement or Gram Panchayat Sarpanch declaration</div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setSelectedRole('tenant'); handleContinue(); }}
              className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-container text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <span>Enter as Tenant Farmer</span>
              <span>→</span>
            </button>
          </div>

          {/* ROLE CARD 3: Landowner */}
          <div
            onClick={() => setSelectedRole('landowner')}
            className={`role-card relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-300 cursor-pointer border ${
              selectedRole === 'landowner'
                ? 'bg-white border-primary-container shadow-xl ring-2 ring-primary-container/20'
                : 'bg-white border-border-light shadow-sm hover:shadow-md'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold">
                  📜 Title-Holder &amp; Cultivator
                </span>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    selectedRole === 'landowner'
                      ? 'bg-primary-container text-white'
                      : 'bg-surface-container text-transparent'
                  }`}
                >
                  ✓
                </div>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-2xl text-secondary">
                  🚜
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary-container leading-tight">Landowner</h3>
                  <p className="text-xs text-on-surface-variant">भूस्वामी / खातेदार किसान</p>
                </div>
              </div>

              <p className="text-xs text-on-surface-variant mb-5 leading-relaxed">
                Designed for registered title-holding agriculturalists managing contiguous or fragmented land parcels and crop loans.
              </p>

              <div className="space-y-2.5 mb-6 text-xs text-on-surface">
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Integrated RoR (Record of Rights) Khasra-Khatauni linking</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Consolidated multi-parcel insurance policy management</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Digital NOC &amp; crop sharing authorization for leasing tenants</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-secondary font-bold">✓</span>
                  <span>Kisan Credit Card (KCC) loan-linked automated premium tally</span>
                </div>
              </div>

              <div className="bg-surface-container-low rounded-xl p-3.5 mb-6 border border-border-light text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-on-surface-variant uppercase font-bold">Input Credentials</span>
                  <span className="text-[11px] text-secondary font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" /> State RoR Auto-Fetch
                  </span>
                </div>
                <div className="font-semibold text-primary-container">Khasra No. / Khata Uni ID • PMFBY ID</div>
                <div className="text-[11px] text-on-surface-variant mt-1">Directly syncs with Bhulekh / Land Records digital registry</div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setSelectedRole('landowner'); handleContinue(); }}
              className="w-full py-3 px-4 rounded-xl bg-primary-container hover:bg-primary text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm"
            >
              <span>Proceed as Landowner</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* ── Active Profile Telemetry & Verification Preview Bar ── */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-border-light">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-secondary-container/70 flex items-center justify-center text-3xl text-primary-container flex-shrink-0">
              {selectedRole === 'agent' ? '📋' : selectedRole === 'tenant' ? '🌾' : '🚜'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] uppercase text-secondary font-bold tracking-wider">Selected Role Profile</span>
                <span className="px-2 py-0.5 rounded bg-surface-container text-xs font-bold text-on-surface-variant">
                  {meta.badge}
                </span>
              </div>
              <p className="text-base font-bold text-primary-container mt-0.5">
                {meta.heading}
              </p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {meta.desc}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto flex-shrink-0">
            <Link
              to="/login"
              className="flex-1 md:flex-initial px-5 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-xs font-bold transition-colors flex items-center justify-center gap-1.5 border border-border-light"
            >
              <span>🔑 Direct Login</span>
            </Link>
            <button
              type="button"
              onClick={handleContinue}
              disabled={isLoggingIn}
              className="flex-1 md:flex-initial px-6 py-2.5 rounded-xl bg-primary-container hover:bg-primary text-white text-xs font-bold shadow-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>{isLoggingIn ? 'Authenticating...' : 'Continue with Selection'}</span>
              <span>→</span>
            </button>
          </div>
        </div>

        {/* ── Bottom Helper & Clarification Drawer (PMFBY Guidelines) ── */}
        <div className="bg-surface-container-low rounded-2xl p-6 border border-border-light">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-xl text-primary flex-shrink-0 mt-0.5">
              ⚖️
            </div>
            <div className="flex-1">
              <h4 className="text-base font-bold text-primary-container mb-1">
                Need help identifying your category under PMFBY Guidelines?
              </h4>
              <p className="text-xs sm:text-sm text-on-surface-variant mb-4 leading-relaxed">
                Under the revised Pradhan Mantri Fasal Bima Yojana (PMFBY) norms, non-loanee and tenant farmers receive identical coverage benefits as title-holding cultivators. Here is how your rights and documentation operate:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-on-surface-variant">
                <div className="bg-white p-4 rounded-xl border border-border-light">
                  <div className="flex items-center gap-2 text-primary-container font-bold text-sm mb-1">
                    <span className="text-secondary">✓</span>
                    Tenant / Sharecropper Protection
                  </div>
                  <p className="leading-relaxed">
                    Tenants are not disqualified if the landlord refuses to share the RoR. A self-declaration notarized agreement or Gram Panchayat verification form qualifies you for full claim disbursement straight to your bank account.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-border-light">
                  <div className="flex items-center gap-2 text-primary-container font-bold text-sm mb-1">
                    <span className="text-secondary">✓</span>
                    Landowner &amp; Loanee Coordination
                  </div>
                  <p className="leading-relaxed">
                    Title-holders who have leased their land can issue a digital No-Objection Certificate (NOC) inside DHAAN to avoid duplicate insurance claims on the same Khasra geo-parcel coordinates.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 mt-4 pt-4 border-t border-border-light text-xs text-on-surface-variant">
                <div className="flex items-center gap-2">
                  <span>Need help over the phone? Call toll-free <strong>1800-180-1551</strong> (Kisan Call Centre, 6 AM – 10 PM)</span>
                </div>
                <a className="inline-flex items-center gap-1 text-secondary font-bold hover:underline" href="#">
                  Download PMFBY Formats &amp; Tenancy Guidelines (PDF) 📄
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
