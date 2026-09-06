import { useState } from 'react';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../i18n/LanguageContext';

export default function LoginPage() {
  const { isAuthenticated, role, login } = useAuth();
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  // Active portal tab: 'user' (Farmer & Field User) vs 'admin' (Institutional Authority Desk)
  const [activeTab, setActiveTab] = useState('user');

  // Farmer form state
  const [farmerId, setFarmerId] = useState('PMFBY-2025-KR-948210');
  const [farmerPin, setFarmerPin] = useState('849201');
  const [showFarmerPin, setShowFarmerPin] = useState(false);

  // Admin form state
  const [orgType, setOrgType] = useState('insurers');
  const [officerCode, setOfficerCode] = useState('INS-AIC-ND-4029');
  const [officerEmail, setOfficerEmail] = useState('priya@pmfby.gov.in');
  const [adminPasscode, setAdminPasscode] = useState('pmfby-authority-secure-2025');
  const [showAdminPass, setShowAdminPass] = useState(false);
  const [totp, setTotp] = useState(['7', '4', '0', '9', '2', '8']);

  // Shared state
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successFeedback, setSuccessFeedback] = useState('');

  // If already authenticated, redirect
  if (isAuthenticated) {
    if (role === 'insurance' || role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (role === 'government') return <Navigate to="/govt/dashboard" replace />;
    return <Navigate to="/farmer" replace />;
  }

  // Handle TOTP input advance
  const handleTotpChange = (index, value) => {
    if (value.length > 1) value = value.slice(-1);
    const newTotp = [...totp];
    newTotp[index] = value;
    setTotp(newTotp);

    // Auto advance focus
    if (value && index < 5) {
      const nextInput = document.getElementById(`totp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleTotpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !totp[index] && index > 0) {
      const prevInput = document.getElementById(`totp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  // Farmer login submit
  const handleFarmerSubmit = async (e) => {
    if (e) e.preventDefault();
    setServerError('');
    setSuccessFeedback('');
    if (!farmerId.trim()) {
      setServerError('Please enter your PMFBY Policy ID or Application ID.');
      return;
    }
    setIsLoading(true);

    try {
      const result = await login(farmerId.trim(), farmerPin);
      if (result.error) {
        setServerError(result.error);
        setIsLoading(false);
        return;
      }
      setSuccessFeedback('Authenticated successfully. Redirecting to your Kisan Workspace...');
      setTimeout(() => {
        navigate('/farmer');
      }, 600);
    } catch {
      setServerError('Authentication failed. Please verify credentials.');
      setIsLoading(false);
    }
  };

  // Admin login submit
  const handleAdminSubmit = async (e) => {
    if (e) e.preventDefault();
    setServerError('');
    setSuccessFeedback('');
    if (!officerCode.trim() && !officerEmail.trim()) {
      setServerError('Please provide your Institutional Authority ID or official email.');
      return;
    }
    setIsLoading(true);

    try {
      const identifier = officerCode.trim() || officerEmail.trim();
      const result = await login(identifier, adminPasscode);
      if (result.error) {
        setServerError(result.error);
        setIsLoading(false);
        return;
      }

      setSuccessFeedback('Identity verified. Decrypting regional node clearance...');
      setTimeout(() => {
        const r = result.user?.role;
        if (r === 'government') {
          navigate('/govt/dashboard');
        } else {
          navigate('/admin/dashboard');
        }
      }, 700);
    } catch {
      setServerError('Institutional verification failed. Please check your credentials and 2FA token.');
      setIsLoading(false);
    }
  };

  // Quick Persona Autofill Handlers
  const fillFarmerPersona = (id, pin) => {
    setFarmerId(id);
    setFarmerPin(pin);
    setServerError('');
  };

  const fillAdminPersona = (type, code, email) => {
    setOrgType(type);
    setOfficerCode(code);
    setOfficerEmail(email);
    setAdminPasscode('admin123');
    setServerError('');
  };

  return (
    <div style={{ backgroundColor: 'var(--color-surface)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* ── TOP INSTITUTIONAL HEADER ───────────────────────────────── */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backgroundColor: 'rgba(248, 250, 246, 0.95)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--color-outline-variant)',
          padding: '12px 24px',
        }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', color: 'inherit' }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                backgroundColor: 'var(--color-primary-container)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: 22,
                flexShrink: 0,
              }}
            >
              <span className="material-symbols-outlined">potted_plant</span>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontFamily: 'Newsreader, serif', fontSize: 22, fontWeight: 700, color: 'var(--color-primary-container)', lineHeight: 1 }}>
                  DHAAN
                </span>
                <span
                  style={{
                    backgroundColor: 'var(--color-secondary-container)',
                    color: 'var(--color-on-secondary-fixed)',
                    fontSize: 10,
                    fontWeight: 800,
                    padding: '2px 6px',
                    borderRadius: 4,
                    letterSpacing: '0.05em',
                  }}
                >
                  PMFBY
                </span>
              </div>
              <span style={{ fontSize: 11, color: 'var(--color-on-surface-variant)', display: 'block', marginTop: 2 }}>
                National Unified Agriculture Insurance &amp; Telemetry Portal
              </span>
            </div>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={() => setLanguage(language === 'hi' ? 'en' : 'hi')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 8,
                backgroundColor: 'var(--color-surface-container-low)',
                border: '1px solid var(--color-outline-variant)',
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--color-on-surface)',
                cursor: 'pointer',
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 16 }}>translate</span>
              <span>{language === 'hi' ? 'हिन्दी' : 'EN'}</span>
            </button>

            <Link
              to="/roles"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 14px',
                borderRadius: 8,
                backgroundColor: 'var(--color-surface-container)',
                border: '1px solid var(--color-outline-variant)',
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--color-primary-container)',
                textDecoration: 'none',
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 16, color: 'var(--color-secondary)' }}>swap_horiz</span>
              <span className="hidden-xs">Roles &amp; Guidelines</span>
            </Link>

            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary-container)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>person</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTAINER ─────────────────────────────────────────── */}
      <main style={{ flex: 1, padding: '24px 20px 60px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          {/* Breadcrumb & Institutional Status Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              padding: '10px 16px',
              backgroundColor: 'var(--color-surface-container-low)',
              borderRadius: 12,
              border: '1px solid var(--color-outline-variant)',
              marginBottom: 24,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--color-on-surface-variant)' }}>
              <Link to="/" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 15 }}>home</span>
                <span>DHAAN</span>
              </Link>
              <span>/</span>
              <span>Institutional Gateway</span>
              <span>/</span>
              <strong style={{ color: 'var(--color-primary-container)' }}>
                {activeTab === 'user' ? 'Farmer & Field User Authentication' : 'Admin & Authority Desk'}
              </strong>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 11, color: 'var(--color-on-surface-variant)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--color-secondary)' }} />
                <span>Live Node: <strong>ND-CLUSTER-04</strong></span>
              </div>
              <span>•</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 14, color: 'var(--color-secondary)' }}>verified_user</span>
                <span>NIC &amp; MeitY Tier-III Compliant</span>
              </div>
              <span>•</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span className="material-symbols-outlined" style={{ fontSize: 14, color: 'var(--color-secondary)' }}>lock</span>
                <span>256-Bit SHA</span>
              </div>
            </div>
          </div>

          {/* Page Title Section */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 24 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span
                  style={{
                    backgroundColor: 'var(--color-secondary-container)',
                    color: 'var(--color-on-secondary-fixed)',
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: 4,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  Statutory Verification Desk
                </span>
                <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>Session Key: #AU-2025-Q2-9884</span>
              </div>
              <h1 style={{ fontFamily: 'Newsreader, serif', fontSize: 32, fontWeight: 600, color: 'var(--color-primary-container)', margin: 0, lineHeight: 1.2 }}>
                National Crop Insurance &amp; Claims Management Console
              </h1>
              <p style={{ fontSize: 14, color: 'var(--color-on-surface-variant)', marginTop: 6, marginBottom: 0, maxWidth: 840 }}>
                Authorized clearance portal for Underwriters, State Agricultural Directorate (DAO), Central PMFBY Nodal Bureau, and Enrolled Cultivators.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  backgroundColor: 'var(--color-surface-container)',
                  borderRadius: 8,
                  fontSize: 12,
                  color: 'var(--color-on-surface)',
                  fontWeight: 600,
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 16, color: 'var(--color-secondary)' }}>shield_locked</span>
                <span>Mutual TLS Enabled</span>
              </div>
            </div>
          </div>

          {/* ── BENTO / EDITORIAL SPLIT GRID ───────────────────────────── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, alignItems: 'stretch' }}>
            {/* ── LEFT PANE: DEEP FOREST GREEN AUTHORITY CARD ─────────── */}
            <aside
              style={{
                backgroundColor: 'var(--color-primary-container)',
                color: '#ffffff',
                borderRadius: 16,
                padding: '32px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 8px 32px rgba(2, 24, 6, 0.18)',
                position: 'relative',
                overflow: 'hidden',
                minHeight: 560,
              }}
            >
              {/* Background ambient accents */}
              <div
                style={{
                  position: 'absolute',
                  top: -60,
                  right: -60,
                  width: 220,
                  height: 220,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(58, 105, 61, 0.25)',
                  filter: 'blur(40px)',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: -40,
                  left: -40,
                  width: 240,
                  height: 240,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(164, 212, 130, 0.15)',
                  filter: 'blur(40px)',
                  pointerEvents: 'none',
                }}
              />

              <div style={{ position: 'relative', zIndex: 10 }}>
                {/* Emblem & Bureau Branding */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      backgroundColor: 'rgba(255, 255, 255, 0.12)',
                      backdropFilter: 'blur(8px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-tertiary-fixed)',
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 28 }}>account_balance</span>
                  </div>
                  <div>
                    <h2 style={{ fontFamily: 'Newsreader, serif', fontSize: 20, fontWeight: 700, margin: 0, color: '#ffffff' }}>
                      DHAAN Governance
                    </h2>
                    <p style={{ fontSize: 11, color: '#a0d39e', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '2px 0 0' }}>
                      Ministry of Agriculture &amp; Farmers Welfare
                    </p>
                  </div>
                </div>

                <div style={{ height: 2, width: 48, backgroundColor: 'rgba(164, 212, 130, 0.4)', marginBottom: 20 }} />

                {/* Editorial Headline */}
                <div style={{ marginBottom: 24 }}>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      backgroundColor: 'rgba(255, 255, 255, 0.12)',
                      color: 'var(--color-tertiary-fixed)',
                      padding: '3px 8px',
                      borderRadius: 4,
                      display: 'inline-block',
                      marginBottom: 10,
                    }}
                  >
                    {activeTab === 'user' ? 'Kisan Telemetry Access' : 'Institutional Multi-Tenant Desk'}
                  </span>
                  <h3 style={{ fontFamily: 'Newsreader, serif', fontSize: 28, fontWeight: 600, lineHeight: 1.25, margin: 0, color: '#f8faf6' }}>
                    From Seeds of Soil to Direct Digital Assurance.
                  </h3>
                  <p style={{ fontFamily: 'Newsreader, serif', fontStyle: 'italic', fontSize: 16, color: '#cdeacc', margin: '8px 0 0' }}>
                    “Technology in every field. Trust in every harvest.”
                  </p>
                </div>

                {/* Dynamic Context Narratives */}
                {activeTab === 'user' ? (
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', backdropFilter: 'blur(8px)', borderRadius: 12, padding: 16, marginBottom: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-tertiary-fixed)', marginBottom: 6 }}>
                      <span className="material-symbols-outlined" style={{ fontSize: 18 }}>badge</span>
                      <strong style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        PMFBY Kisan ID Authentication
                      </strong>
                    </div>
                    <p style={{ fontSize: 13, color: '#e1e3df', lineHeight: 1.5, margin: 0 }}>
                      Direct policy credentials verification for enrolled farmers. Track your season coverage, claim indemnities, and view satellite parcel monitoring instantly with your PMFBY Policy ID.
                    </p>
                  </div>
                ) : (
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', backdropFilter: 'blur(8px)', borderRadius: 12, padding: 16, marginBottom: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-tertiary-fixed)', marginBottom: 6 }}>
                      <span className="material-symbols-outlined" style={{ fontSize: 18 }}>shield</span>
                      <strong style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        Institutional Authority Gateway
                      </strong>
                    </div>
                    <p style={{ fontSize: 13, color: '#e1e3df', lineHeight: 1.5, margin: 0 }}>
                      Secure gateway for Insurance Underwriters (AIC, HDFC ERGO, SBI General), State Agriculture Officers (DAO/BDO), and MoA&amp;FW PMFBY Central Bureau.
                    </p>
                  </div>
                )}

                {/* Live System Metric HUD */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.06)', borderRadius: 10, padding: '12px 14px' }}>
                    <span style={{ fontSize: 11, color: '#cdeacc', display: 'block' }}>
                      {activeTab === 'user' ? 'Total Enrolled Area' : 'Audit Response Time'}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
                      <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-tertiary-fixed)' }}>
                        {activeTab === 'user' ? '12.4M ha' : '< 4.2 hrs'}
                      </span>
                      <span className="material-symbols-outlined" style={{ fontSize: 14, color: 'var(--color-tertiary-fixed)' }}>trending_up</span>
                    </div>
                    <span style={{ fontSize: 11, color: 'rgba(205, 234, 204, 0.7)', marginTop: 2, display: 'block' }}>
                      {activeTab === 'user' ? '98.4% verified' : '99.4% SLA benchmark'}
                    </span>
                  </div>

                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.06)', borderRadius: 10, padding: '12px 14px' }}>
                    <span style={{ fontSize: 11, color: '#cdeacc', display: 'block' }}>
                      {activeTab === 'user' ? 'Avg Claim Payout' : 'Active Claims In-Review'}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
                      <span style={{ fontSize: 20, fontWeight: 700, color: '#ffffff' }}>
                        {activeTab === 'user' ? '72 Hours' : '1,420+'}
                      </span>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: 'var(--color-secondary-fixed)', display: 'inline-block' }} />
                    </div>
                    <span style={{ fontSize: 11, color: 'rgba(205, 234, 204, 0.7)', marginTop: 2, display: 'block' }}>
                      {activeTab === 'user' ? 'Instant DBT via PFMS' : 'Kharif & Rabi parcels'}
                    </span>
                  </div>
                </div>

                {/* Inline Telemetry Sparkline */}
                <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.06)', borderRadius: 10, padding: 12, marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, fontSize: 11 }}>
                    <span style={{ color: '#cdeacc' }}>Settlement Flow (Past 7 Days)</span>
                    <span style={{ color: 'var(--color-tertiary-fixed)', fontWeight: 700 }}>₹ 142.8 Cr Disbursed</span>
                  </div>
                  <svg style={{ width: '100%', height: 36, color: 'var(--color-tertiary-fixed)' }} viewBox="0 0 280 40" preserveAspectRatio="none">
                    <path d="M0 32 L40 28 L80 34 L120 18 L160 22 L200 12 L240 15 L280 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M0 32 L40 28 L80 34 L120 18 L160 22 L200 12 L240 15 L280 6 L280 40 L0 40 Z" fill="currentColor" fillOpacity="0.12" />
                  </svg>
                </div>
              </div>

              {/* Card Footer Helpline */}
              <div style={{ position: 'relative', zIndex: 10, paddingTop: 16, borderTop: '1px solid rgba(255, 255, 255, 0.12)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 20, color: 'var(--color-tertiary-fixed)' }}>headset_mic</span>
                    <div>
                      <span style={{ fontSize: 10, color: '#cdeacc', textTransform: 'uppercase', display: 'block' }}>Kisan Sahayata 24×7</span>
                      <strong style={{ fontSize: 13, color: '#ffffff' }}>1800-180-1551 (Toll Free)</strong>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      padding: '4px 8px',
                      borderRadius: 6,
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      fontSize: 11,
                      color: '#ffffff',
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 14 }}>verified_user</span>
                    <span>Gov Certified</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* ── RIGHT PANE: INTERACTIVE FORM CARD ──────────────────── */}
            <section
              style={{
                backgroundColor: 'var(--color-surface-container-lowest)',
                borderRadius: 16,
                padding: '32px 28px',
                border: '1px solid var(--color-outline-variant)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                {/* Role Switcher Tabs */}
                <div
                  style={{
                    backgroundColor: 'var(--color-surface-container-low)',
                    padding: 4,
                    borderRadius: 12,
                    display: 'flex',
                    gap: 6,
                    marginBottom: 24,
                    border: '1px solid var(--color-outline-variant)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('user');
                      setServerError('');
                      setSuccessFeedback('');
                    }}
                    style={{
                      flex: 1,
                      padding: '12px 16px',
                      borderRadius: 10,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: 'none',
                      transition: 'all 0.2s ease',
                      backgroundColor: activeTab === 'user' ? 'var(--color-surface-container-lowest)' : 'transparent',
                      color: activeTab === 'user' ? 'var(--color-primary-container)' : 'var(--color-on-surface-variant)',
                      boxShadow: activeTab === 'user' ? '0 2px 8px rgba(0, 0, 0, 0.06)' : 'none',
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 18, color: 'var(--color-secondary)' }}>psychiatry</span>
                    <span>Farmer &amp; Field User</span>
                    <span
                      style={{
                        fontSize: 10,
                        backgroundColor: 'var(--color-secondary-container)',
                        color: 'var(--color-on-secondary-fixed)',
                        padding: '2px 6px',
                        borderRadius: 4,
                      }}
                    >
                      PMFBY Only
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('admin');
                      setServerError('');
                      setSuccessFeedback('');
                    }}
                    style={{
                      flex: 1,
                      padding: '12px 16px',
                      borderRadius: 10,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: 'pointer',
                      border: 'none',
                      transition: 'all 0.2s ease',
                      backgroundColor: activeTab === 'admin' ? 'var(--color-surface-container-lowest)' : 'transparent',
                      color: activeTab === 'admin' ? 'var(--color-primary-container)' : 'var(--color-on-surface-variant)',
                      boxShadow: activeTab === 'admin' ? '0 2px 8px rgba(0, 0, 0, 0.06)' : 'none',
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>admin_panel_settings</span>
                    <span>Admin &amp; Authority Desk</span>
                    <span
                      style={{
                        fontSize: 10,
                        backgroundColor: 'var(--color-surface-container-high)',
                        color: 'var(--color-on-surface-variant)',
                        padding: '2px 6px',
                        borderRadius: 4,
                      }}
                    >
                      Insurance &amp; Gov
                    </span>
                  </button>
                </div>

                {/* Feedback Alerts */}
                {serverError && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 14px',
                      borderRadius: 8,
                      backgroundColor: 'var(--color-error-container)',
                      color: 'var(--color-on-error-container)',
                      fontSize: 13,
                      marginBottom: 16,
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>error</span>
                    <span>{serverError}</span>
                  </div>
                )}

                {successFeedback && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 14px',
                      borderRadius: 8,
                      backgroundColor: 'var(--color-secondary-container)',
                      color: 'var(--color-on-secondary-fixed)',
                      fontSize: 13,
                      marginBottom: 16,
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>check_circle</span>
                    <span>{successFeedback}</span>
                  </div>
                )}

                {/* ── TAB 1: FARMER & FIELD USER LOGIN ───────────────── */}
                {activeTab === 'user' && (
                  <div>
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 700,
                              backgroundColor: 'var(--color-secondary-container)',
                              color: 'var(--color-on-secondary-fixed)',
                              padding: '2px 6px',
                              borderRadius: 4,
                            }}
                          >
                            PMFBY Kisan Authentication
                          </span>
                          <span style={{ fontSize: 11, color: 'var(--color-on-surface-variant)' }}>• Rabi &amp; Kharif Cycle</span>
                        </div>
                        <h2 style={{ fontFamily: 'Newsreader, serif', fontSize: 22, fontWeight: 600, color: 'var(--color-primary-container)', margin: 0 }}>
                          Welcome to DHAAN Portal
                        </h2>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          fontSize: 11,
                          backgroundColor: 'var(--color-surface-container-low)',
                          padding: '4px 8px',
                          borderRadius: 6,
                          color: 'var(--color-on-surface-variant)',
                        }}
                      >
                        <span className="material-symbols-outlined" style={{ fontSize: 14, color: 'var(--color-secondary)' }}>language</span>
                        <span>Multi-lingual enabled</span>
                      </div>
                    </div>

                    {/* Quick Demo Persona Chips */}
                    <div style={{ marginBottom: 18 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-on-surface-variant)', marginBottom: 6 }}>
                        1-Click Demo Profiles:
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        <button
                          type="button"
                          onClick={() => fillFarmerPersona('PMFBY-2025-KR-948210', '849201')}
                          style={{
                            padding: '6px 10px',
                            borderRadius: 6,
                            border: '1px solid var(--color-outline-variant)',
                            backgroundColor: farmerId === 'PMFBY-2025-KR-948210' ? 'var(--color-secondary-container)' : 'var(--color-surface-container-low)',
                            color: 'var(--color-on-surface)',
                            fontSize: 11,
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          🌱 Ramesh (Owner: PMFBY-2025-KR)
                        </button>
                        <button
                          type="button"
                          onClick={() => fillFarmerPersona('PMFBY-2025-TN-612401', '849201')}
                          style={{
                            padding: '6px 10px',
                            borderRadius: 6,
                            border: '1px solid var(--color-outline-variant)',
                            backgroundColor: farmerId === 'PMFBY-2025-TN-612401' ? 'var(--color-secondary-container)' : 'var(--color-surface-container-low)',
                            color: 'var(--color-on-surface)',
                            fontSize: 11,
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          🤝 Sunita (Tenant: PMFBY-2025-TN)
                        </button>
                        <button
                          type="button"
                          onClick={() => fillFarmerPersona('CSC-VLE-84920', '849201')}
                          style={{
                            padding: '6px 10px',
                            borderRadius: 6,
                            border: '1px solid var(--color-outline-variant)',
                            backgroundColor: farmerId === 'CSC-VLE-84920' ? 'var(--color-secondary-container)' : 'var(--color-surface-container-low)',
                            color: 'var(--color-on-surface)',
                            fontSize: 11,
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          📋 Arjun (Surveyor: CSC-VLE)
                        </button>
                      </div>
                    </div>

                    {/* Farmer Form */}
                    <form onSubmit={handleFarmerSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                          <label htmlFor="farmer-id-input" style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-primary-container)' }}>
                            PMFBY Application / Policy ID (or Kisan ID)
                          </label>
                          <span style={{ fontSize: 11, color: 'var(--color-secondary)', fontWeight: 600 }}>
                            Self-Attested OK
                          </span>
                        </div>
                        <div style={{ position: 'relative' }}>
                          <span
                            className="material-symbols-outlined"
                            style={{
                              position: 'absolute',
                              left: 12,
                              top: 13,
                              fontSize: 18,
                              color: 'var(--color-secondary)',
                            }}
                          >
                            badge
                          </span>
                          <input
                            id="farmer-id-input"
                            type="text"
                            value={farmerId}
                            onChange={(e) => setFarmerId(e.target.value.toUpperCase())}
                            placeholder="e.g. PMFBY-2025-KR-948210"
                            required
                            style={{
                              width: '100%',
                              padding: '12px 14px 12px 38px',
                              borderRadius: 8,
                              border: '1px solid var(--color-outline-variant)',
                              backgroundColor: 'var(--color-surface)',
                              fontSize: 14,
                              fontWeight: 600,
                              letterSpacing: '0.04em',
                              outline: 'none',
                              color: 'var(--color-on-surface)',
                              boxSizing: 'border-box',
                            }}
                          />
                        </div>
                        <span style={{ fontSize: 11, color: 'var(--color-on-surface-variant)', display: 'block', marginTop: 3 }}>
                          Found on your crop insurance acknowledgment slip or PM-KISAN certificate.
                        </span>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                          <label htmlFor="farmer-pin-input" style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-primary-container)' }}>
                            Security PIN or Password
                          </label>
                          <span style={{ fontSize: 11, color: 'var(--color-secondary)', fontWeight: 600, cursor: 'pointer' }}>
                            Default Demo: 849201
                          </span>
                        </div>
                        <div style={{ position: 'relative' }}>
                          <span
                            className="material-symbols-outlined"
                            style={{
                              position: 'absolute',
                              left: 12,
                              top: 13,
                              fontSize: 18,
                              color: 'var(--color-on-surface-variant)',
                            }}
                          >
                            key
                          </span>
                          <input
                            id="farmer-pin-input"
                            type={showFarmerPin ? 'text' : 'password'}
                            value={farmerPin}
                            onChange={(e) => setFarmerPin(e.target.value)}
                            placeholder="Enter 6-digit Kisan PIN"
                            required
                            style={{
                              width: '100%',
                              padding: '12px 38px 12px 38px',
                              borderRadius: 8,
                              border: '1px solid var(--color-outline-variant)',
                              backgroundColor: 'var(--color-surface)',
                              fontSize: 14,
                              outline: 'none',
                              color: 'var(--color-on-surface)',
                              boxSizing: 'border-box',
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => setShowFarmerPin(!showFarmerPin)}
                            style={{
                              position: 'absolute',
                              right: 12,
                              top: 12,
                              border: 'none',
                              background: 'transparent',
                              color: 'var(--color-on-surface-variant)',
                              cursor: 'pointer',
                            }}
                          >
                            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                              {showFarmerPin ? 'visibility_off' : 'visibility'}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Device Trust & SSL Info */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '8px 12px',
                          backgroundColor: 'var(--color-surface-container-low)',
                          borderRadius: 8,
                          fontSize: 12,
                        }}
                      >
                        <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', color: 'var(--color-on-surface)' }}>
                          <input type="checkbox" defaultChecked style={{ accentColor: 'var(--color-primary-container)' }} />
                          <span>Remember PMFBY ID on this trusted device</span>
                        </label>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--color-secondary)', fontWeight: 700, fontSize: 11 }}>
                          <span className="material-symbols-outlined" style={{ fontSize: 13 }}>shield_person</span>
                          <span>SSL 256-bit</span>
                        </span>
                      </div>

                      {/* Submit CTA */}
                      <button
                        type="submit"
                        disabled={isLoading}
                        style={{
                          width: '100%',
                          padding: '14px 20px',
                          borderRadius: 8,
                          backgroundColor: 'var(--color-primary-container)',
                          color: '#ffffff',
                          fontSize: 14,
                          fontWeight: 700,
                          border: 'none',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 8,
                          boxShadow: '0 2px 8px rgba(2, 24, 6, 0.15)',
                          marginTop: 4,
                        }}
                      >
                        {isLoading ? (
                          <>
                            <span className="material-symbols-outlined animate-spin" style={{ fontSize: 18 }}>sync</span>
                            <span>Verifying PMFBY ID...</span>
                          </>
                        ) : (
                          <>
                            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>verified</span>
                            <span>Access Kisan Dashboard with PMFBY ID</span>
                            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
                          </>
                        )}
                      </button>
                    </form>

                    {/* Offline / Field Surveyor Quick Link */}
                    <div
                      style={{
                        marginTop: 16,
                        padding: '12px 14px',
                        borderRadius: 8,
                        backgroundColor: 'var(--color-surface-container)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: '50%',
                            backgroundColor: 'var(--color-secondary-container)',
                            color: 'var(--color-on-secondary-fixed)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: 16 }}>share_location</span>
                        </div>
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary-container)' }}>
                            Field Surveyor or CSC VLE Agent?
                          </div>
                          <div style={{ fontSize: 11, color: 'var(--color-on-surface-variant)' }}>
                            Fast-track geotagged harvest assessments offline
                          </div>
                        </div>
                      </div>
                      <Link
                        to="/roles"
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: 'var(--color-secondary)',
                          textDecoration: 'none',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Agent Quick-Pass &rarr;
                      </Link>
                    </div>
                  </div>
                )}

                {/* ── TAB 2: ADMIN & AUTHORITY DESK LOGIN ────────────── */}
                {activeTab === 'admin' && (
                  <div>
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                          <span
                            style={{
                              fontSize: 10,
                              fontWeight: 700,
                              backgroundColor: 'var(--color-primary-container)',
                              color: '#ffffff',
                              padding: '2px 6px',
                              borderRadius: 4,
                            }}
                          >
                            Authorized Institutions Gateway
                          </span>
                          <span style={{ fontSize: 11, color: 'var(--color-on-surface-variant)' }}>• Multi-Tenant Desk</span>
                        </div>
                        <h2 style={{ fontFamily: 'Newsreader, serif', fontSize: 22, fontWeight: 600, color: 'var(--color-primary-container)', margin: 0 }}>
                          Institutional Authority Desk
                        </h2>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          fontSize: 11,
                          backgroundColor: 'var(--color-surface-container-low)',
                          padding: '4px 8px',
                          borderRadius: 6,
                          color: 'var(--color-primary-container)',
                          fontWeight: 700,
                        }}
                      >
                        <span className="material-symbols-outlined" style={{ fontSize: 14, color: 'var(--color-secondary)' }}>verified_user</span>
                        <span>NIC Tier-III</span>
                      </div>
                    </div>

                    {/* Quick Demo Persona Chips */}
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-on-surface-variant)', marginBottom: 6 }}>
                        1-Click Authority Profiles:
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        <button
                          type="button"
                          onClick={() => fillAdminPersona('insurers', 'INS-AIC-ND-4029', 'priya@pmfby.gov.in')}
                          style={{
                            padding: '6px 10px',
                            borderRadius: 6,
                            border: '1px solid var(--color-outline-variant)',
                            backgroundColor: officerCode === 'INS-AIC-ND-4029' ? 'var(--color-secondary-container)' : 'var(--color-surface-container-low)',
                            color: 'var(--color-on-surface)',
                            fontSize: 11,
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          🏢 Priya Mehta (Insurance Underwriter: INS-AIC-ND-4029)
                        </button>
                        <button
                          type="button"
                          onClick={() => fillAdminPersona('state_dao', 'DAO-PB-4102', 'rajesh@agriculture.gov.in')}
                          style={{
                            padding: '6px 10px',
                            borderRadius: 6,
                            border: '1px solid var(--color-outline-variant)',
                            backgroundColor: officerCode === 'DAO-PB-4102' ? 'var(--color-secondary-container)' : 'var(--color-surface-container-low)',
                            color: 'var(--color-on-surface)',
                            fontSize: 11,
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          🏛️ Rajesh Sharma (Govt DAO: DAO-PB-4102)
                        </button>
                      </div>
                    </div>

                    {/* Admin Form */}
                    <form onSubmit={handleAdminSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      {/* Entity dropdown */}
                      <div>
                        <label htmlFor="admin-org-select" style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary-container)', display: 'block', marginBottom: 4 }}>
                          Designated Organization Entity
                        </label>
                        <div style={{ position: 'relative' }}>
                          <span
                            className="material-symbols-outlined"
                            style={{
                              position: 'absolute',
                              left: 12,
                              top: 11,
                              fontSize: 18,
                              color: 'var(--color-secondary)',
                            }}
                          >
                            domain
                          </span>
                          <select
                            id="admin-org-select"
                            value={orgType}
                            onChange={(e) => setOrgType(e.target.value)}
                            style={{
                              width: '100%',
                              padding: '10px 14px 10px 38px',
                              borderRadius: 8,
                              border: '1px solid var(--color-outline-variant)',
                              backgroundColor: 'var(--color-surface)',
                              fontSize: 13,
                              fontWeight: 600,
                              outline: 'none',
                              color: 'var(--color-on-surface)',
                              boxSizing: 'border-box',
                            }}
                          >
                            <option value="insurers">1. Insurance Underwriters (AIC, HDFC ERGO, SBI General, ICICI Lombard)</option>
                            <option value="state_dao">2. State / District Agriculture Department (DAO, KVK Officers)</option>
                            <option value="central_pmfby">3. PMFBY Central Authority &amp; Ministry of Agriculture (MoA&amp;FW)</option>
                            <option value="independent_surveyors">4. Accredited Independent Claim Surveyors &amp; Loss Assessors</option>
                          </select>
                        </div>
                      </div>

                      {/* Dual Code & Email */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                        <div>
                          <label htmlFor="officer-code-input" style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary-container)', display: 'block', marginBottom: 4 }}>
                            Authority ID / Officer Code
                          </label>
                          <div style={{ position: 'relative' }}>
                            <span className="material-symbols-outlined" style={{ position: 'absolute', left: 10, top: 11, fontSize: 16, color: 'var(--color-on-surface-variant)' }}>badge</span>
                            <input
                              id="officer-code-input"
                              type="text"
                              value={officerCode}
                              onChange={(e) => setOfficerCode(e.target.value.toUpperCase())}
                              placeholder="INS-AIC-ND-4029"
                              required
                              style={{
                                width: '100%',
                                padding: '10px 10px 10px 32px',
                                borderRadius: 8,
                                border: '1px solid var(--color-outline-variant)',
                                backgroundColor: 'var(--color-surface)',
                                fontSize: 12,
                                fontWeight: 700,
                                fontFamily: 'monospace',
                                color: 'var(--color-on-surface)',
                                boxSizing: 'border-box',
                              }}
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="officer-email-input" style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary-container)', display: 'block', marginBottom: 4 }}>
                            Institutional Gov Email
                          </label>
                          <div style={{ position: 'relative' }}>
                            <span className="material-symbols-outlined" style={{ position: 'absolute', left: 10, top: 11, fontSize: 16, color: 'var(--color-on-surface-variant)' }}>mail</span>
                            <input
                              id="officer-email-input"
                              type="email"
                              value={officerEmail}
                              onChange={(e) => setOfficerEmail(e.target.value)}
                              placeholder="priya@pmfby.gov.in"
                              required
                              style={{
                                width: '100%',
                                padding: '10px 10px 10px 32px',
                                borderRadius: 8,
                                border: '1px solid var(--color-outline-variant)',
                                backgroundColor: 'var(--color-surface)',
                                fontSize: 12,
                                color: 'var(--color-on-surface)',
                                boxSizing: 'border-box',
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Passcode */}
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                          <label htmlFor="admin-passcode-input" style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary-container)' }}>
                            Security Access Key / Passcode
                          </label>
                          <span style={{ fontSize: 11, color: 'var(--color-secondary)', fontWeight: 600 }}>
                            Demo Key: admin123
                          </span>
                        </div>
                        <div style={{ position: 'relative' }}>
                          <span className="material-symbols-outlined" style={{ position: 'absolute', left: 12, top: 11, fontSize: 18, color: 'var(--color-on-surface-variant)' }}>vpn_key</span>
                          <input
                            id="admin-passcode-input"
                            type={showAdminPass ? 'text' : 'password'}
                            value={adminPasscode}
                            onChange={(e) => setAdminPasscode(e.target.value)}
                            placeholder="Enter institutional passcode"
                            required
                            style={{
                              width: '100%',
                              padding: '10px 36px 10px 36px',
                              borderRadius: 8,
                              border: '1px solid var(--color-outline-variant)',
                              backgroundColor: 'var(--color-surface)',
                              fontSize: 13,
                              color: 'var(--color-on-surface)',
                              boxSizing: 'border-box',
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => setShowAdminPass(!showAdminPass)}
                            style={{ position: 'absolute', right: 10, top: 10, border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--color-on-surface-variant)' }}
                          >
                            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                              {showAdminPass ? 'visibility_off' : 'visibility'}
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* 2FA TOTP Rolling Token */}
                      <div style={{ padding: '10px 12px', backgroundColor: 'var(--color-surface-container-low)', borderRadius: 8 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: 'var(--color-primary-container)' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>token</span>
                            <span>2-Factor Security Token / TOTP</span>
                          </div>
                          <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-secondary)', backgroundColor: '#fff', padding: '2px 6px', borderRadius: 4 }}>
                            FIPS 140-2 Encrypted
                          </span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6 }}>
                          {totp.map((digit, i) => (
                            <input
                              key={i}
                              id={`totp-${i}`}
                              type="text"
                              maxLength={1}
                              value={digit}
                              onChange={(e) => handleTotpChange(i, e.target.value)}
                              onKeyDown={(e) => handleTotpKeyDown(i, e)}
                              style={{
                                height: 40,
                                textAlign: 'center',
                                fontSize: 18,
                                fontWeight: 700,
                                fontFamily: 'monospace',
                                borderRadius: 6,
                                border: '1px solid var(--color-outline-variant)',
                                backgroundColor: '#ffffff',
                                color: 'var(--color-primary-container)',
                                outline: 'none',
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={isLoading}
                        style={{
                          width: '100%',
                          padding: '14px 20px',
                          borderRadius: 8,
                          backgroundColor: 'var(--color-primary-container)',
                          color: '#ffffff',
                          fontSize: 14,
                          fontWeight: 700,
                          border: 'none',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 8,
                          boxShadow: '0 2px 8px rgba(2, 24, 6, 0.15)',
                          marginTop: 4,
                        }}
                      >
                        {isLoading ? (
                          <>
                            <span className="material-symbols-outlined animate-spin" style={{ fontSize: 18 }}>sync</span>
                            <span>Verifying Credentials &amp; Certificate...</span>
                          </>
                        ) : (
                          <>
                            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>shield_person</span>
                            <span>Authorize &amp; Access Admin Console</span>
                            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
                          </>
                        )}
                      </button>

                      {/* SSO options */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 4 }}>
                        <button
                          type="button"
                          onClick={() => fillAdminPersona('insurers', 'INS-AIC-ND-4029', 'priya@pmfby.gov.in')}
                          style={{
                            padding: '8px 12px',
                            borderRadius: 6,
                            backgroundColor: 'var(--color-surface-container-low)',
                            border: '1px solid var(--color-outline-variant)',
                            fontSize: 12,
                            fontWeight: 600,
                            color: 'var(--color-on-surface)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 6,
                            cursor: 'pointer',
                          }}
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: 16, color: 'var(--color-secondary)' }}>cloud_done</span>
                          <span>MeriPehchan (SSO)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => fillAdminPersona('state_dao', 'DAO-PB-4102', 'rajesh@agriculture.gov.in')}
                          style={{
                            padding: '8px 12px',
                            borderRadius: 6,
                            backgroundColor: 'var(--color-surface-container-low)',
                            border: '1px solid var(--color-outline-variant)',
                            fontSize: 12,
                            fontWeight: 600,
                            color: 'var(--color-on-surface)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 6,
                            cursor: 'pointer',
                          }}
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: 16, color: 'var(--color-primary-container)' }}>fingerprint</span>
                          <span>NIC e-Sign / Token</span>
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>

              {/* Bottom Security Info Ribbon */}
              <div
                style={{
                  marginTop: 20,
                  paddingTop: 14,
                  borderTop: '1px solid var(--color-outline-variant)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 11,
                  color: 'var(--color-on-surface-variant)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 14, color: 'var(--color-secondary)' }}>security</span>
                    <span>256-Bit SHA Encryption</span>
                  </span>
                  <span>•</span>
                  <span>Bharat Agri-Stack Unified</span>
                </div>
                <div>
                  Authority Helpdesk: <strong style={{ color: 'var(--color-primary-container)' }}>gov-support@dhaan.pmfby.gov.in</strong>
                </div>
              </div>
            </section>
          </div>

          {/* ── SUPPLEMENTARY FEATURE BENTO CARDS ─────────────────────── */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, marginTop: 24 }}>
            <div
              style={{
                padding: '20px',
                borderRadius: 14,
                backgroundColor: 'var(--color-surface-container-lowest)',
                border: '1px solid var(--color-outline-variant)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                display: 'flex',
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  backgroundColor: 'var(--color-secondary-container)',
                  color: 'var(--color-on-secondary-fixed)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 24 }}>satellite_alt</span>
              </div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-primary-container)', margin: '0 0 4px' }}>
                  Sentinel Synthetic Aperture
                </h3>
                <p style={{ fontSize: 12.5, color: 'var(--color-on-surface-variant)', lineHeight: 1.5, margin: 0 }}>
                  Cloud-penetrating SAR radar scans your paddy fields every 5 days, confirming inundation and lodging events automatically.
                </p>
              </div>
            </div>

            <div
              style={{
                padding: '20px',
                borderRadius: 14,
                backgroundColor: 'var(--color-surface-container-lowest)',
                border: '1px solid var(--color-outline-variant)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                display: 'flex',
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  backgroundColor: 'var(--color-secondary-container)',
                  color: 'var(--color-on-secondary-fixed)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 24 }}>account_balance_wallet</span>
              </div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-primary-container)', margin: '0 0 4px' }}>
                  Direct Benefit Transfer (DBT)
                </h3>
                <p style={{ fontSize: 12.5, color: 'var(--color-on-surface-variant)', lineHeight: 1.5, margin: 0 }}>
                  Approved claim sums are electronically credited straight to your Aadhaar-seeded bank account with zero middleman deductions.
                </p>
              </div>
            </div>

            <div
              style={{
                padding: '20px',
                borderRadius: 14,
                backgroundColor: 'var(--color-surface-container-lowest)',
                border: '1px solid var(--color-outline-variant)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                display: 'flex',
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  backgroundColor: 'var(--color-secondary-container)',
                  color: 'var(--color-on-secondary-fixed)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 24 }}>spatial_tracking</span>
              </div>
              <div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-primary-container)', margin: '0 0 4px' }}>
                  Zero-Discrepancy AI
                </h3>
                <p style={{ fontSize: 12.5, color: 'var(--color-on-surface-variant)', lineHeight: 1.5, margin: 0 }}>
                  Cross-verifies geotagged photo claims against Indian Meteorological Dept (IMD) local rainfall grids to stop bogus rejections.
                </p>
              </div>
            </div>
          </div>

          {/* ── BOTTOM STATUTORY GOVERNANCE PILLARS ───────────────────── */}
          <section style={{ marginTop: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-secondary)' }}>
                  National Settlement Protocol
                </span>
                <h2 style={{ fontFamily: 'Newsreader, serif', fontSize: 22, fontWeight: 600, color: 'var(--color-primary-container)', margin: '2px 0 0' }}>
                  Statutory Governance Pillars
                </h2>
              </div>
              <span style={{ fontSize: 12, color: 'var(--color-on-surface-variant)' }}>
                Certified under PMFBY Operational Guidelines Chapter 7
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
              {/* Pillar 1 */}
              <div
                style={{
                  backgroundColor: 'var(--color-surface-container-lowest)',
                  padding: 20,
                  borderRadius: 14,
                  border: '1px solid var(--color-outline-variant)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: 'var(--color-secondary-container)',
                      color: 'var(--color-on-secondary-fixed)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 12,
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 22 }}>diversity_3</span>
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-primary-container)', margin: '0 0 6px' }}>
                    Multi-Party Consensus
                  </h3>
                  <p style={{ fontSize: 12.5, color: 'var(--color-on-surface-variant)', lineHeight: 1.5, margin: 0 }}>
                    Insurance companies and State Agriculture Departments cross-verify satellite NDVI telemetry against ground CCE (Crop Cutting Experiments) in joint dispute resolution sessions.
                  </p>
                </div>
                <div style={{ marginTop: 14, paddingTop: 10, borderTop: '1px solid var(--color-surface-container-high)', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--color-secondary)', fontWeight: 600 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 14 }}>fact_check</span>
                    <span>Dual-Signoff Required</span>
                  </span>
                  <span style={{ color: 'var(--color-on-surface-variant)' }}>Zero Single-Point Veto</span>
                </div>
              </div>

              {/* Pillar 2 */}
              <div
                style={{
                  backgroundColor: 'var(--color-surface-container-lowest)',
                  padding: 20,
                  borderRadius: 14,
                  border: '1px solid var(--color-outline-variant)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: 'var(--color-surface-container)',
                      color: 'var(--color-primary-container)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 12,
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 22 }}>share_location</span>
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-primary-container)', margin: '0 0 6px' }}>
                    Anti-Tamper Audit Trail
                  </h3>
                  <p style={{ fontSize: 12.5, color: 'var(--color-on-surface-variant)', lineHeight: 1.5, margin: 0 }}>
                    Immutable geo-fenced logs for every surveyor inspection. Field assessments are cryptographically watermarked with GPS coordinates, azimuth, and local weather station data.
                  </p>
                </div>
                <div style={{ marginTop: 14, paddingTop: 10, borderTop: '1px solid var(--color-surface-container-high)', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--color-secondary)', fontWeight: 600 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 14 }}>lock_clock</span>
                    <span>Append-Only Ledger</span>
                  </span>
                  <span style={{ color: 'var(--color-on-surface-variant)' }}>SHA-256 Hashes</span>
                </div>
              </div>

              {/* Pillar 3 */}
              <div
                style={{
                  backgroundColor: 'var(--color-surface-container-lowest)',
                  padding: 20,
                  borderRadius: 14,
                  border: '1px solid var(--color-outline-variant)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      backgroundColor: 'var(--color-secondary-container)',
                      color: 'var(--color-on-secondary-fixed)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 12,
                    }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 22 }}>account_balance_wallet</span>
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-primary-container)', margin: '0 0 6px' }}>
                    Real-time PFMS / DBT Integration
                  </h3>
                  <p style={{ fontSize: 12.5, color: 'var(--color-on-surface-variant)', lineHeight: 1.5, margin: 0 }}>
                    Automated trigger for direct benefit transfers via the Public Financial Management System immediately upon dual-authority approval, preventing administrative latency.
                  </p>
                </div>
                <div style={{ marginTop: 14, paddingTop: 10, borderTop: '1px solid var(--color-surface-container-high)', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--color-secondary)', fontWeight: 600 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 14 }}>bolt</span>
                    <span>Aadhaar-Linked DBT</span>
                  </span>
                  <span style={{ color: 'var(--color-on-surface-variant)' }}>&lt; 24h Payout Turnaround</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
