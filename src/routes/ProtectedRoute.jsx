import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute — redirects unauthenticated users to /login.
 * Optionally checks for specific roles.
 *
 * Props:
 *   children     — the protected content
 *   allowedRoles — optional array of allowed roles (e.g., ['insurance'])
 */
export default function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    // Wrong role — redirect to appropriate home
    if (role === 'insurance') return <Navigate to="/admin/dashboard" replace />;
    if (role === 'government') return <Navigate to="/govt/dashboard" replace />;
    return <Navigate to="/farmer" replace />;
  }

  return children;
}
