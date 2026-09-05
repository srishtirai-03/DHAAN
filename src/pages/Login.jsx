import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Sprout, Mail, Lock, LogIn, AlertCircle, Loader2 } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Login() {
  const { isAuthenticated, login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState({});

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) {
      newErrors.email = "Email or Admin ID is required.";
    }
    if (!password.trim()) {
      newErrors.password = "Password is required.";
    }
    return newErrors;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    // Show inline error on blur if field is empty
    const newErrors = { ...errors };
    if (field === "email" && !email.trim()) {
      newErrors.email = "Email or Admin ID is required.";
    } else if (field === "email") {
      delete newErrors.email;
    }
    if (field === "password" && !password.trim()) {
      newErrors.password = "Password is required.";
    } else if (field === "password") {
      delete newErrors.password;
    }
    setErrors(newErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    // Simulate brief network delay for realism
    setTimeout(() => {
      login(email);
      navigate("/admin/dashboard");
    }, 600);
  };

  return (
    <div className="login-page">
      {/* Decorative background elements */}
      <div className="login-bg-pattern" />

      <div className="login-card">
        {/* Branding */}
        <div className="login-brand">
          <div className="login-brand-icon">
            <Sprout size={30} strokeWidth={2.2} />
          </div>
          <h1>DHAAN</h1>
          <p className="login-brand-subtitle">Admin Portal</p>
          <p className="login-brand-tagline">
            Pradhan Mantri Fasal Bima Yojana — Crop Insurance Management
          </p>
        </div>

        {/* Divider */}
        <div className="login-divider" />

        {/* Form */}
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {/* Email field */}
          <div className={`form-group ${errors.email && touched.email ? "has-error" : ""}`}>
            <label htmlFor="login-email">Email / Admin ID</label>
            <div className="login-input-wrapper">
              <Mail
                size={18}
                className="login-input-icon"
              />
              <input
                id="login-email"
                type="text"
                className={`form-input login-input ${errors.email && touched.email ? "input-error" : ""}`}
                placeholder="admin@dhaan.gov.in"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email && e.target.value.trim()) {
                    setErrors((prev) => {
                      const next = { ...prev };
                      delete next.email;
                      return next;
                    });
                  }
                }}
                onBlur={() => handleBlur("email")}
                autoComplete="username"
              />
            </div>
            {errors.email && touched.email && (
              <span className="field-error">
                <AlertCircle size={14} />
                {errors.email}
              </span>
            )}
          </div>

          {/* Password field */}
          <div className={`form-group ${errors.password && touched.password ? "has-error" : ""}`}>
            <label htmlFor="login-password">Password</label>
            <div className="login-input-wrapper">
              <Lock
                size={18}
                className="login-input-icon"
              />
              <input
                id="login-password"
                type="password"
                className={`form-input login-input ${errors.password && touched.password ? "input-error" : ""}`}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password && e.target.value.trim()) {
                    setErrors((prev) => {
                      const next = { ...prev };
                      delete next.password;
                      return next;
                    });
                  }
                }}
                onBlur={() => handleBlur("password")}
                autoComplete="current-password"
              />
            </div>
            {errors.password && touched.password && (
              <span className="field-error">
                <AlertCircle size={14} />
                {errors.password}
              </span>
            )}
          </div>

          {/* Login button */}
          <button
            type="submit"
            className="btn btn-primary btn-block login-btn"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="spin" />
                Signing in...
              </>
            ) : (
              <>
                <LogIn size={18} />
                Sign In
              </>
            )}
          </button>
        </form>

        {/* Demo hint */}
        <div className="login-hint">
          <p><strong>Demo Mode</strong></p>
          <p>Enter any email and password to sign in.</p>
        </div>

        {/* Footer */}
        <div className="login-footer">
          <p>DHAAN v1.0 — PMFBY Insurance Management System</p>
          <p>© 2025 Ministry of Agriculture & Farmers Welfare</p>
        </div>
      </div>
    </div>
  );
}
