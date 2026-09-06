import { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import GovSidebar from './GovSidebar';
import FarmerHeader from './FarmerHeader';

/**
 * GovLayout — wrapper for all /govt/* routes.
 * Only accessible to users with the 'government' role.
 */
export default function GovLayout() {
  const { role } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Block non-government users
  if (role !== 'government') {
    if (role === 'insurance') return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/farmer" replace />;
  }

  return (
    <div className={`gov-layout ${sidebarCollapsed ? 'gov-layout--collapsed' : ''}`}>
      <GovSidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(prev => !prev)}
      />

      {/* Mobile overlay */}
      {sidebarCollapsed && (
        <div
          className="gov-layout__overlay"
          onClick={() => setSidebarCollapsed(false)}
        />
      )}

      <div className="gov-layout__main">
        <FarmerHeader onMenuToggle={() => setSidebarCollapsed(prev => !prev)} />
        <main className="gov-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
