import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import * as authService from '../services/authService';

export const AuthContext = createContext(null);

/**
 * Role-based permissions for the farmer portal.
 * owner & renter get full access; worker has restrictions.
 */
const rolePermissions = {
  owner: {
    canUploadPhotos: true,
    canApplyInsurance: true,
    canSubmitClaim: true,
    canEditProfile: true,
    canViewInsurance: true,
    canViewCrops: true,
    needsApproval: false,
  },
  renter: {
    canUploadPhotos: true,
    canApplyInsurance: true,
    canSubmitClaim: true,
    canEditProfile: true,
    canViewInsurance: true,
    canViewCrops: true,
    needsApproval: false,
  },
  worker: {
    canUploadPhotos: false, // needs owner permission
    canApplyInsurance: false,
    canSubmitClaim: false,
    canEditProfile: false,
    canViewInsurance: true,
    canViewCrops: true,
    needsApproval: true,
  },
  insurance: { canUploadPhotos: true, canApplyInsurance: true, canSubmitClaim: true, canEditProfile: true, canViewInsurance: true, canViewCrops: true, needsApproval: false },
  government: { canUploadPhotos: false, canApplyInsurance: false, canSubmitClaim: false, canEditProfile: false, canViewInsurance: true, canViewCrops: true, needsApproval: false },
};

/**
 * Determine which portal a role belongs to.
 */
function getPortalForRole(role) {
  if (role === 'insurance' || role === 'admin') return 'admin';
  if (role === 'government') return 'govt';
  return 'farmer'; // owner, renter, worker
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = useCallback(async (identifier, password) => {
    const result = await authService.login(identifier, password);
    if (result.user) {
      // Normalize old 'admin' role to 'insurance'
      if (result.user.role === 'admin') {
        result.user.role = 'insurance';
      }
      // Normalize old 'agent' role to 'worker'
      if (result.user.role === 'agent') {
        result.user.role = 'worker';
      }
      setUser(result.user);
      setIsAuthenticated(true);
    }
    return result;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  // Derived
  const role = user?.role || null;
  const portal = role ? getPortalForRole(role) : null;
  const permissions = useMemo(() => rolePermissions[role] || rolePermissions.owner, [role]);

  const value = {
    user,
    role,
    portal,
    permissions,
    isAuthenticated,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
