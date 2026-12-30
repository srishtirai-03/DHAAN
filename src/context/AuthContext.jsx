import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem('dhaan_token') || '';
    } catch {
      return '';
    }
  });
  const [loading, setLoading] = useState(true);

  const apiFetch = useCallback(
    async (path, options = {}) => {
      const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const res = await fetch(path, {
        ...options,
        headers,
        credentials: 'include',
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(data.error || `Request failed (${res.status})`);
        err.status = res.status;
        throw err;
      }
      return data;
    },
    [token]
  );

  const refreshSession = useCallback(async () => {
    try {
      const data = await apiFetch('/api/auth/me');
      setUser(data.user);
      setProfile(data.profile || null);
    } catch {
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, [apiFetch]);

  useEffect(() => {
    refreshSession();
  }, [refreshSession]);

  const login = async (identifier, password, portal) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ identifier, password, portal }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Login failed.');
    setToken(data.token);
    setUser(data.user);
    try {
      localStorage.setItem('dhaan_token', data.token);
    } catch {
      // ignore storage errors
    }
    return data.user;
  };

  const register = async (payload) => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Registration failed.');
    setToken(data.token);
    setUser(data.user);
    try {
      localStorage.setItem('dhaan_token', data.token);
    } catch {
      // ignore storage errors
    }
    return data.user;
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch {
      // ignore
    }
    setToken('');
    setUser(null);
    setProfile(null);
    try {
      localStorage.removeItem('dhaan_token');
    } catch {
      // ignore
    }
  };

  const homePathForRole = (role) => {
    if (role === 'admin') return '/admin';
    if (role === 'gov_officer') return '/gov';
    return '/user';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        token,
        loading,
        apiFetch,
        refreshSession,
        login,
        register,
        logout,
        homePathForRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
