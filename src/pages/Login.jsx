import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import {
  Sprout, Wheat, Leaf, Users, Shield, Heart, Building2,
  Mail, Lock, LogIn, AlertCircle, Loader2, Cpu, Umbrella,
  HandHeart, UserCheck, Landmark, User, Briefcase
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Tabs from '../components/ui/Tabs';
import Input from '../components/ui/Input';

const loginTabs = [
  {
    key: 'farmer',
    label: 'User Portal',
    icon: Wheat,
    activeColor: 'var(--color-brand)',
  },
  {
    key: 'admin',
    label: 'Admin Portal',
    icon: Building2,
    activeColor: 'var(--color-accent-terracotta)',
  },
];

const featureIcons = [
  { icon: Cpu, label: 'AI-Powered Assessments' },
  { icon: Umbrella, label: 'Insurance Protection' },
  { icon: HandHeart, label: 'Farmer Empowerment' },
  { icon: Users, label: 'Stronger Communities' },
];

const adminSubRoles = [
  { key: 'insurance', label: 'Insurance Company', icon: Briefcase, desc: 'Manage policies, claims, verifications' },
  { key: 'government', label: 'Government Officer', icon: Landmark, desc: 'Oversight, compliance, budget' },
];

const userSubRoles = [
  { key: 'owner', label: 'Owner-Farmer', icon: User, desc: 'Full land & crop management' },
  { key: 'renter', label: 'Renter-Farmer', icon: Users, desc: 'Rented land management' },
  { key: 'worker', label: 'Farm Assistant', icon: HandHeart, desc: 'Assist with farm operations' },
];

export default function LoginPage() {
  const { isAuthenticated, role, login } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('farmer');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState({});

  // If already authenticated, redirect
  if (isAuthenticated) {
    if (role === 'insurance') return <Navigate to="/admin/dashboard" replace />;
    if (role === 'government') return <Navigate to="/govt/dashboard" replace />;
    return <Navigate to="/farmer" replace />;
  }

  const validate = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'Username or email is required.';
    if (!password.trim()) newErrors.password = 'Password is required.';
    return newErrors;
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const newErrors = { ...errors };
    if (field === 'username' && !username.trim()) {
      newErrors.username = 'Username or email is required.';
    } else if (field === 'username') {
      delete newErrors.username;
    }
    if (field === 'password' && !password.trim()) {
      newErrors.password = 'Password is required.';
    } else if (field === 'password') {
      delete newErrors.password;
    }
    setErrors(newErrors);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ username: true, password: true });
    setServerError('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      const result = await login(username, password);
      if (result.error) {
        setServerError(result.error);
        setIsLoading(false);
        return;
      }

      // Route based on resolved role
      const r = result.user.role;
      if (r === 'insurance' || r === 'admin') {
        navigate('/admin/dashboard');
      } else if (r === 'government') {
        navigate('/govt/dashboard');
      } else {
        navigate('/farmer');
      }
    } catch {
      setServerError('Something went wrong. Please try again.');
      setIsLoading(false);
    }
  };

  const isAdminTab = activeTab === 'admin';
  const buttonColor = isAdminTab ? 'admin' : 'primary';
  const subRoles = isAdminTab ? adminSubRoles : userSubRoles;

  return (
    <div className="login-gateway">
      {/* Tagline strip */}
      <div className="login-tagline-strip">
        <Leaf size={16} />
        <span>Better Data &bull; Safer Harvests &bull; Brighter Futures</span>
      </div>

      {/* ── LEFT PANEL (brand storytelling) ── */}
      <div className="login-left">
        <div className="login-left-content">
          {/* Brand */}
          <div className="login-brand-header">
            <Sprout size={48} strokeWidth={2} />
            <h1 className="login-brand-name">DHAAN</h1>
          </div>
          <p className="login-brand-full">
            Digital Harvest Assessment &amp; AI-powered Insurance Network
          </p>

          {/* Hero illustration placeholder */}
          <div className="login-hero-illustration">
            <div className="login-illustration-scene">
              <div className="login-scene-sun"></div>
              <div className="login-scene-hills"></div>
              <div className="login-scene-field">
                <Wheat size={48} className="login-wheat-1" />
                <Wheat size={56} className="login-wheat-2" />
                <Wheat size={44} className="login-wheat-3" />
                <Sprout size={40} className="login-sprout-1" />
              </div>
            </div>
          </div>

          {/* Feature icons */}
          <div className="login-feature-row">
            {featureIcons.map((f, i) => (
              <div key={i} className="login-feature-item">
                <f.icon size={28} strokeWidth={1.5} />
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL (functional login form) ── */}
      <div className="login-right">
        <div className="login-card-wrapper">
          <div className="login-card-inner">
            {/* Header */}
            <div className="login-form-header">
              <h2>Welcome to DHAAN</h2>
              <p>Choose your login portal</p>
            </div>

            {/* Role tabs */}
            <Tabs
              tabs={loginTabs}
              active={activeTab}
              onChange={(key) => {
                setActiveTab(key);
                setServerError('');
              }}
            />

            {/* Sub-role cards */}
            <div className="login-subrole-row">
              {subRoles.map(sr => (
                <div key={sr.key} className="login-subrole-card">
                  <sr.icon size={18} />
                  <div>
                    <span className="login-subrole-card__label">{sr.label}</span>
                    <span className="login-subrole-card__desc">{sr.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Server error */}
            {serverError && (
              <div className="login-server-error" role="alert">
                <AlertCircle size={20} />
                <span>{serverError}</span>
              </div>
            )}

            {/* Form */}
            <form className="login-form-fields" onSubmit={handleSubmit} noValidate>
              <Input
                id="login-username"
                label="Username or Email"
                icon={Mail}
                type="text"
                placeholder={isAdminTab ? 'admin_insurance or admin_govt' : 'your_username'}
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errors.username && e.target.value.trim()) {
                    setErrors(prev => { const n = { ...prev }; delete n.username; return n; });
                  }
                  setServerError('');
                }}
                onBlur={() => handleBlur('username')}
                error={touched.username ? errors.username : undefined}
                autoComplete="username"
              />

              <Input
                id="login-password"
                label="Password"
                icon={Lock}
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password && e.target.value.trim()) {
                    setErrors(prev => { const n = { ...prev }; delete n.password; return n; });
                  }
                  setServerError('');
                }}
                onBlur={() => handleBlur('password')}
                error={touched.password ? errors.password : undefined}
                autoComplete="current-password"
              />

              <div className="login-forgot">
                <a href="#" onClick={e => e.preventDefault()}>Forgot password?</a>
              </div>

              <button
                type="submit"
                className={`dhaan-btn dhaan-btn--${buttonColor} dhaan-btn--lg dhaan-btn--full`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={22} className="spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <LogIn size={22} />
                    <span>Login &rarr;</span>
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="login-divider-line">
              <span>OR</span>
            </div>

            {/* Security badge */}
            <div className="login-security-badge">
              <Shield size={18} />
              <span>Secure Access for a Better Agricultural Future</span>
            </div>

            {/* Demo hint */}
            <div className="login-demo-hint">
              <p><strong>Demo Accounts:</strong></p>
              <div className="login-demo-accounts">
                {isAdminTab ? (
                  <>
                    <span><UserCheck size={14} /> admin_insurance / admin123</span>
                    <span><UserCheck size={14} /> admin_govt / admin123</span>
                  </>
                ) : (
                  <>
                    <span><UserCheck size={14} /> ramesh_owner / dhaan123</span>
                    <span><UserCheck size={14} /> sunita_renter / dhaan123</span>
                    <span><UserCheck size={14} /> arjun_worker / dhaan123</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
