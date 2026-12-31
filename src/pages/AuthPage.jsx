import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Sprout,
  ShieldCheck,
  Landmark,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  KeyRound,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { GovLogoPlaceholder, DhaanLogo } from '../components/PortalLogos';
import { GlideTabs, ProgressButton } from '../components/MotionPrimitives';
import { FarmerPictogram, VoiceSpeakButton } from '../components/VisualAssist';

const DEV_ACCOUNTS = [
  { portal: 'user', label: 'Owner Farmer', email: 'owner@dhaan.dev', pass: 'Dhaan@2026', desc: 'Full farm, AI, insurance & claims' },
  { portal: 'user', label: 'Renter Farmer', email: 'renter@dhaan.dev', pass: 'Dhaan@2026', desc: 'Rented land & tenancy eligibility' },
  { portal: 'user', label: 'Farm Assistant', email: 'assistant@dhaan.dev', pass: 'Dhaan@2026', desc: 'Assigned farms only' },
  { portal: 'admin', label: 'Admin Staff', email: 'admin@dhaan.dev', pass: 'Admin@2026', desc: 'Verification & operations' },
  { portal: 'gov', label: 'Gov Officer', email: 'gov@dhaan.gov.dev', pass: 'Gov@2026', desc: 'DHAAN GOV oversight' },
];

export default function AuthPage() {
  const { login, register, homePathForRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [portal, setPortal] = useState('user'); // 'user' | 'admin' | 'gov'
  const [mode, setMode] = useState('login'); // 'login' | 'register' | 'forgot' | 'reset'
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [devResetCode, setDevResetCode] = useState('');

  const [form, setForm] = useState({
    identifier: '',
    password: '',
    name: '',
    email: '',
    phone: '',
    role: 'owner_farmer',
    state: 'Madhya Pradesh',
    district: '',
    village: '',
    resetCode: '',
    newPassword: '',
  });

  const setField = (k, v) => {
    setForm((p) => ({ ...p, [k]: v }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      if (mode === 'login') {
        const u = await login(form.identifier, form.password, portal);
        const dest = location.state?.from || homePathForRole(u.role);
        navigate(dest, { replace: true });
      } else if (mode === 'register') {
        const u = await register({
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
          phone: form.phone,
          state: form.state,
          district: form.district,
          village: form.village,
        });
        navigate(homePathForRole(u.role), { replace: true });
      } else if (mode === 'forgot') {
        const res = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: form.email }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Could not process request.');
        setSuccess(data.message);
        if (data.devResetCode) setDevResetCode(data.devResetCode);
        setMode('reset');
      } else if (mode === 'reset') {
        const res = await fetch('/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: form.email,
            code: form.resetCode,
            newPassword: form.newPassword,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Reset failed.');
        setSuccess(data.message);
        setMode('login');
      }
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const quickFill = (acct) => {
    setPortal(acct.portal);
    setMode('login');
    setError('');
    setForm((p) => ({ ...p, identifier: acct.email, password: acct.pass }));
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col">
      <div className="india-accent-bar" />
      <header className="border-b border-[#C9D8C7] bg-[#FFFFFF]">
        <div className="portal-container py-3 flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <GovLogoPlaceholder compact />
            <DhaanLogo compact />
            <div>
              <p className="text-base font-serif-editorial text-lg font-semibold text-[#204B37] leading-tight tracking-wide">
                DHAAN
              </p>
              <p className="text-[11px] font-medium text-[#204B37] leading-snug">
                Data-driven Holistic Agricultural Analytics Network
              </p>
              <p className="text-[11px] font-medium text-[#204B37] leading-snug">
                किसान का विश्वास, विज्ञान का साथ।
              </p>
            </div>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#C9D8C7] bg-white px-3 py-1.5 text-sm font-semibold text-[#204B37] hover:bg-[#FFFFFF]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Public Portal</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 portal-container py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Auth Card */}
        <div className="lg:col-span-7 rounded-md border border-[#C9D8C7] bg-white overflow-hidden">
          {/* Portal Selector Tabs (Tab Pill Glide) */}
          <GlideTabs
            variant="underline"
            ariaLabel="Select authentication portal"
            value={portal}
            onChange={(id) => {
              setPortal(id);
              setMode('login');
              setError('');
              setSuccess('');
            }}
            items={[
              { id: 'user', label: 'User Portal', icon: Sprout },
              { id: 'admin', label: 'Admin Portal', icon: ShieldCheck },
              { id: 'gov', label: 'DHAAN GOV', icon: Landmark },
            ]}
          />

          <div className="p-6 sm:p-8 space-y-5 bg-white">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                {portal === 'user' && (
                  <FarmerPictogram kind="seed" size="md" className="mt-0.5" />
                )}
                <div>
                  <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">
                    {mode === 'login' &&
                      (portal === 'user'
                        ? 'Sign in to User Portal'
                        : portal === 'admin'
                        ? 'DHAAN Administration Login'
                        : 'Government Portal (DHAAN GOV) Login')}
                    {mode === 'register' && 'Create Farmer / Assistant Account'}
                    {mode === 'forgot' && 'Forgot Password'}
                    {mode === 'reset' && 'Reset Password'}
                  </h1>
                  <p className="mt-1 text-sm text-[#204B37]/70">
                    {portal === 'user' && 'For Owner Farmers, Renter Farmers, and assigned Farm Assistants.'}
                    {portal === 'admin' && 'Authorised DHAAN verification and operations staff only.'}
                    {portal === 'gov' && 'Restricted access for authorised policy and oversight officials.'}
                  </p>
                </div>
              </div>
              <VoiceSpeakButton
                textEn="Choose User Portal if you are a farmer or farm assistant. Choose Admin Portal for verification staff, or DHAAN GOV for government officers. Enter your email and password, then tap Sign In Securely. New farmers can tap Register below."
                textHi="यदि आप किसान या कृषि सहायक हैं तो यूज़र पोर्टल चुनें। सत्यापन स्टाफ के लिए एडमिन पोर्टल और सरकारी अधिकारियों के लिए धान गव चुनें। अपना ईमेल और पासवर्ड डालें और साइन इन दबाएं। नए किसान नीचे रजिस्टर कर सकते हैं।"
              />
            </div>

            {error && (
              <div role="alert" className="flex items-start gap-2 rounded-sm border border-[#792E46]/40 bg-[#F3E7EA] px-3.5 py-2.5 text-xs sm:text-sm text-[#5E2135]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div role="status" className="flex items-start gap-2 rounded-sm border border-[#204B37]/40 bg-[#FFFFFF] px-3.5 py-2.5 text-xs sm:text-sm text-[#204B37]">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {success}
                  {devResetCode && (
                    <span className="block mt-1 font-bold">
                      Development Reset Code: <code className="rounded bg-white px-1.5 py-0.5">{devResetCode}</code>
                    </span>
                  )}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'login' && (
                <>
                  <div>
                    <label htmlFor="auth-id" className="block text-sm font-semibold text-[#204B37] mb-1">
                      Email or Username
                    </label>
                    <input
                      id="auth-id"
                      type="text"
                      required
                      value={form.identifier}
                      onChange={(e) => setField('identifier', e.target.value)}
                      placeholder="name@dhaan.dev"
                      className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3.5 py-2.5 text-sm text-[#204B37]"
                    />
                  </div>

                  <div>
                    <label htmlFor="auth-pw" className="block text-sm font-semibold text-[#204B37] mb-1">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="auth-pw"
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={form.password}
                        onChange={(e) => setField('password', e.target.value)}
                        placeholder="Enter password"
                        className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3.5 py-2.5 pr-10 text-sm text-[#204B37]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#204B37]/70 hover:text-[#204B37]"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {mode === 'register' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-[#204B37] mb-1">Account Role</label>
                    <select
                      value={form.role}
                      onChange={(e) => setField('role', e.target.value)}
                      className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm text-[#204B37]"
                    >
                      <option value="owner_farmer">Owner Farmer (Owned Land)</option>
                      <option value="renter_farmer">Renter Farmer (Tenancy / Leased Land)</option>
                      <option value="farm_assistant">Farm Assistant (Assigned Farms)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#204B37] mb-1">Full Name</label>
                    <input required type="text" value={form.name} onChange={(e) => setField('name', e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm text-[#204B37]" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#204B37] mb-1">Email</label>
                    <input required type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm text-[#204B37]" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#204B37] mb-1">Password (min 6 chars)</label>
                    <input required type="password" minLength={6} value={form.password} onChange={(e) => setField('password', e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm text-[#204B37]" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#204B37] mb-1">Mobile Number</label>
                    <input type="text" value={form.phone} onChange={(e) => setField('phone', e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm text-[#204B37]" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#204B37] mb-1">State</label>
                    <select value={form.state} onChange={(e) => setField('state', e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm text-[#204B37]">
                      <option>Madhya Pradesh</option>
                      <option>Maharashtra</option>
                      <option>Rajasthan</option>
                      <option>Uttar Pradesh</option>
                      <option>West Bengal</option>
                      <option>Bihar</option>
                      <option>Karnataka</option>
                      <option>Haryana</option>
                      <option>Odisha</option>
                      <option>Gujarat</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#204B37] mb-1">District</label>
                    <input type="text" value={form.district} onChange={(e) => setField('district', e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3 py-2.5 text-sm text-[#204B37]" />
                  </div>
                </div>
              )}

              {(mode === 'forgot' || mode === 'reset') && (
                <div>
                  <label className="block text-sm font-semibold text-[#204B37] mb-1">Registered Email</label>
                  <input required type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3.5 py-2.5 text-sm text-[#204B37]" />
                </div>
              )}

              {mode === 'reset' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#204B37] mb-1">6-Digit Reset Code</label>
                    <input required type="text" value={form.resetCode} onChange={(e) => setField('resetCode', e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3.5 py-2.5 text-sm text-[#204B37]" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#204B37] mb-1">New Password</label>
                    <input required type="password" minLength={6} value={form.newPassword} onChange={(e) => setField('newPassword', e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-white px-3.5 py-2.5 text-sm text-[#204B37]" />
                  </div>
                </div>
              )}

              <ProgressButton
                type="submit"
                loading={loading}
                done={Boolean(success && mode === 'login')}
                progressLabel={mode === 'login' ? 'Signing in...' : 'Submitting...'}
                className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#204B37] px-5 py-3 text-sm font-bold text-white hover:bg-[#183829] disabled:opacity-65 transition-colors"
              >
                <span>
                  {mode === 'login' ? 'Sign In Securely' : mode === 'register' ? 'Create Account' : mode === 'forgot' ? 'Send Reset Code' : 'Update Password'}
                </span>
              </ProgressButton>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#C9D8C7] text-xs font-semibold">
              {mode === 'login' ? (
                <>
                  <button type="button" onClick={() => setMode('forgot')} className="text-[#204B37] hover:underline">
                    Forgot password?
                  </button>
                  {portal === 'user' && (
                    <button type="button" onClick={() => setMode('register')} className="text-[#204B37] hover:underline">
                      New farmer / assistant? Register →
                    </button>
                  )}
                </>
              ) : (
                <button type="button" onClick={() => setMode('login')} className="text-[#204B37] hover:underline">
                  ← Back to Sign In
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Development Test Accounts Card */}
        <aside className="lg:col-span-5 rounded-md border border-[#C9D8C7] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#204B37]">
            <KeyRound className="w-5 h-5 text-[#204B37]" />
            <h2 className="font-serif-editorial text-xl font-semibold text-[#204B37]">Development Test Accounts</h2>
          </div>
          <p className="text-xs text-[#204B37]/70 leading-relaxed">
            Use these seeded development accounts to test strict backend role-based access control
            across User, Admin, and Government portals. Passwords are hashed with <code>scrypt</code>.
          </p>

          <div className="space-y-2.5">
            {DEV_ACCOUNTS.map((acct) => (
              <button
                key={acct.email}
                type="button"
                onClick={() => quickFill(acct)}
                className="w-full text-left rounded-sm border border-[#C9D8C7] bg-[#FFFFFF]/50 p-3.5 hover:border-[#204B37] hover:bg-[#FFFFFF] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#204B37]">{acct.label}</span>
                  <span className="rounded bg-[#FFFFFF] px-2 py-0.5 text-[10px] font-bold uppercase text-[#204B37]">
                    {acct.portal}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#204B37]/70">{acct.desc}</p>
                <p className="mt-1.5 text-[11px] font-mono text-[#204B37]">
                  {acct.email} / {acct.pass}
                </p>
              </button>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}
