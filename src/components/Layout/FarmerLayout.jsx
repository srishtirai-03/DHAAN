import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import FarmerSidebar from './FarmerSidebar';
import FarmerHeader from './FarmerHeader';

export default function FarmerLayout() {
  const { isAuthenticated, role } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Admin/government should not see farmer layout
  if (role === 'admin' || role === 'insurance') {
    return <Navigate to="/admin/dashboard" replace />;
  }
  if (role === 'government') {
    return <Navigate to="/govt/dashboard" replace />;
  }

  return (
    <div className={`farmer-layout ${sidebarCollapsed ? 'farmer-layout--collapsed' : ''}`}>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="farmer-layout__overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <FarmerSidebar
        collapsed={sidebarCollapsed}
        onToggle={() => {
          setSidebarCollapsed(prev => !prev);
          setMobileOpen(prev => !prev);
        }}
      />

      <div className="farmer-layout__main">
        <FarmerHeader
          onMenuToggle={() => {
            setMobileOpen(prev => !prev);
            setSidebarCollapsed(prev => !prev);
          }}
        />
        <main className="farmer-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
