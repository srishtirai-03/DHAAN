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
    <div className="min-h-screen bg-[#FFF8E5] flex flex-col">
      <div className="india-accent-bar" />
      <header className="border-b border-[#C8D3A8] bg-white">
        <div className="portal-container py-3 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <GovLogoPlaceholder compact />
            <DhaanLogo compact />
            <div>
              <p className="text-base font-bold text-[#24451F] leading-tight">
                DHAAN
              </p>
              <p className="text-[11px] font-medium text-[#24451F] leading-snug">
                Data-driven Holistic Agricultural Analytics Network
              </p>
              <p className="text-[11px] font-medium text-[#4F7F2B] leading-snug">
                किसान का विश्वास, विज्ञान का साथ।
              </p>
            </div>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F7F2B] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Public Portal</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 portal-container py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Auth Card */}
        <div className="lg:col-span-7 rounded-2xl border border-[#C8D3A8] bg-white shadow-sm overflow-hidden">
          {/* Portal Selector Tabs */}
          <div className="grid grid-cols-3 border-b border-[#C8D3A8] bg-[#E9EFDA]">
            {[
              { id: 'user', label: 'User Portal', icon: Sprout },
              { id: 'admin', label: 'Admin Portal', icon: ShieldCheck },
              { id: 'gov', label: 'DHAAN GOV', icon: Landmark },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = portal === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setPortal(tab.id);
                    setMode('login');
                    setError('');
                    setSuccess('');
                  }}
                  className={`flex items-center justify-center gap-2 px-3 py-3.5 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
                    active
                      ? 'border-[#4F7F2B] bg-white text-[#24451F]'
                      : 'border-transparent text-[#4D6648] hover:text-[#24451F]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            <div>
              <h1 className="text-2xl font-bold text-[#24451F]">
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
              <p className="mt-1 text-sm text-[#4D6648]">
                {portal === 'user' && 'For Owner Farmers, Renter Farmers, and assigned Farm Assistants.'}
                {portal === 'admin' && 'Authorised DHAAN verification and operations staff only.'}
                {portal === 'gov' && 'Restricted access for authorised policy and oversight officials.'}
              </p>
            </div>

            {error && (
              <div role="alert" className="flex items-start gap-2 rounded-lg border border-[#DDA58E] bg-[#F4E4E5] px-3.5 py-2.5 text-xs sm:text-sm text-[#7D4447]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div role="status" className="flex items-start gap-2 rounded-lg border border-[#4F7F2B]/40 bg-[#E9EFDA] px-3.5 py-2.5 text-xs sm:text-sm text-[#24451F]">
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
                    <label htmlFor="auth-id" className="block text-sm font-semibold text-[#24451F] mb-1">
                      Email or Username
                    </label>
                    <input
                      id="auth-id"
                      type="text"
                      required
                      value={form.identifier}
                      onChange={(e) => setField('identifier', e.target.value)}
                      placeholder="name@dhaan.dev"
                      className="w-full rounded-lg border border-[#C8D3A8] px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="auth-pw" className="block text-sm font-semibold text-[#24451F] mb-1">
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
                        className="w-full rounded-lg border border-[#C8D3A8] px-3.5 py-2.5 pr-10 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4D6648] hover:text-[#24451F]"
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
                    <label className="block text-sm font-semibold text-[#24451F] mb-1">Account Role</label>
                    <select
                      value={form.role}
                      onChange={(e) => setField('role', e.target.value)}
                      className="w-full rounded-lg border border-[#C8D3A8] bg-white px-3 py-2.5 text-sm"
                    >
                      <option value="owner_farmer">Owner Farmer (Owned Land)</option>
                      <option value="renter_farmer">Renter Farmer (Tenancy / Leased Land)</option>
                      <option value="farm_assistant">Farm Assistant (Assigned Farms)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#24451F] mb-1">Full Name</label>
                    <input required type="text" value={form.name} onChange={(e) => setField('name', e.target.value)} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2.5 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#24451F] mb-1">Email</label>
                    <input required type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2.5 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#24451F] mb-1">Password (min 6 chars)</label>
                    <input required type="password" minLength={6} value={form.password} onChange={(e) => setField('password', e.target.value)} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2.5 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#24451F] mb-1">Mobile Number</label>
                    <input type="text" value={form.phone} onChange={(e) => setField('phone', e.target.value)} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2.5 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#24451F] mb-1">State</label>
                    <select value={form.state} onChange={(e) => setField('state', e.target.value)} className="w-full rounded-lg border border-[#C8D3A8] bg-white px-3 py-2.5 text-sm">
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
                    <label className="block text-sm font-semibold text-[#24451F] mb-1">District</label>
                    <input type="text" value={form.district} onChange={(e) => setField('district', e.target.value)} className="w-full rounded-lg border border-[#C8D3A8] px-3 py-2.5 text-sm" />
                  </div>
                </div>
              )}

              {(mode === 'forgot' || mode === 'reset') && (
                <div>
                  <label className="block text-sm font-semibold text-[#24451F] mb-1">Registered Email</label>
                  <input required type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} className="w-full rounded-lg border border-[#C8D3A8] px-3.5 py-2.5 text-sm" />
                </div>
              )}

              {mode === 'reset' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#24451F] mb-1">6-Digit Reset Code</label>
                    <input required type="text" value={form.resetCode} onChange={(e) => setField('resetCode', e.target.value)} className="w-full rounded-lg border border-[#C8D3A8] px-3.5 py-2.5 text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#24451F] mb-1">New Password</label>
                    <input required type="password" minLength={6} value={form.newPassword} onChange={(e) => setField('newPassword', e.target.value)} className="w-full rounded-lg border border-[#C8D3A8] px-3.5 py-2.5 text-sm" />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#4F7F2B] px-5 py-3 text-sm font-bold text-white hover:bg-[#3E6621] disabled:opacity-65 transition-colors"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {mode === 'login' ? 'Sign In Securely' : mode === 'register' ? 'Create Account' : mode === 'forgot' ? 'Send Reset Code' : 'Update Password'}
                </span>
              </button>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E9EFDA] text-xs font-semibold">
              {mode === 'login' ? (
                <>
                  <button type="button" onClick={() => setMode('forgot')} className="text-[#4F7F2B] hover:underline">
                    Forgot password?
                  </button>
                  {portal === 'user' && (
                    <button type="button" onClick={() => setMode('register')} className="text-[#24451F] hover:underline">
                      New farmer / assistant? Register →
                    </button>
                  )}
                </>
              ) : (
                <button type="button" onClick={() => setMode('login')} className="text-[#4F7F2B] hover:underline">
                  ← Back to Sign In
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Development Test Accounts Card */}
        <aside className="lg:col-span-5 rounded-2xl border border-[#C8D3A8] bg-[#E9EFDA] p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#24451F]">
            <KeyRound className="w-5 h-5 text-[#4F7F2B]" />
            <h2 className="text-base font-bold">Development Test Accounts</h2>
          </div>
          <p className="text-xs text-[#4D6648] leading-relaxed">
            Use these seeded development accounts to test strict backend role-based access control
            across User, Admin, and Government portals. Passwords are hashed with <code>scrypt</code>.
          </p>

          <div className="space-y-2.5">
            {DEV_ACCOUNTS.map((acct) => (
              <button
                key={acct.email}
                type="button"
                onClick={() => quickFill(acct)}
                className="w-full text-left rounded-xl border border-[#C8D3A8] bg-white p-3.5 hover:border-[#4F7F2B] hover:shadow-xs transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#24451F]">{acct.label}</span>
                  <span className="rounded bg-[#E9EFDA] px-2 py-0.5 text-[10px] font-bold uppercase text-[#4F7F2B]">
                    {acct.portal}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#4D6648]">{acct.desc}</p>
                <p className="mt-1.5 text-[11px] font-mono text-[#24451F]">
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
