import { NavLink, useLocation } from 'react-router-dom';
import {
  Sprout, LayoutDashboard, Shield, Camera,
  Wheat, User, LogOut, ChevronLeft, Users, CalendarDays
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';
import Badge from '../ui/Badge';

const navItems = [
  { path: '/farmer/dashboard', labelKey: 'dashboard', icon: LayoutDashboard },
  { path: '/farmer/insurance', labelKey: 'insurance', icon: Shield },
  { path: '/farmer/timeline', labelKey: 'timeline', icon: Camera },
  { path: '/farmer/crops', labelKey: 'crops', icon: Wheat },
  { path: '/farmer/community', labelKey: 'community', icon: Users },
  { path: '/farmer/archive', labelKey: 'archive', icon: CalendarDays },
  { path: '/farmer/profile', labelKey: 'profile', icon: User },
];

const roleBadge = {
  owner: 'brand',
  renter: 'terracotta',
  worker: 'info',
};

export default function FarmerSidebar({ collapsed, onToggle }) {
  const { user, role, logout } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/farmer/dashboard') {
      return location.pathname === '/farmer/dashboard' || location.pathname === '/farmer';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <aside className={`farmer-sidebar ${collapsed ? 'farmer-sidebar--collapsed' : ''}`}>
      {/* Brand */}
      <div className="farmer-sidebar__brand">
        <NavLink to="/farmer/dashboard" className="farmer-sidebar__logo">
          <Sprout size={28} strokeWidth={2.2} />
          {!collapsed && <span className="farmer-sidebar__logo-text">{t.common.appName}</span>}
        </NavLink>
        <button
          className="farmer-sidebar__toggle"
          onClick={onToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <ChevronLeft size={20} className={collapsed ? 'rotate-180' : ''} />
        </button>
      </div>

      {/* User info */}
      {!collapsed && user && (
        <div className="farmer-sidebar__user">
          <div className="farmer-sidebar__avatar">
            {user.name?.charAt(0) || 'F'}
          </div>
          <div className="farmer-sidebar__user-info">
            <span className="farmer-sidebar__user-name">{user.name}</span>
            <Badge variant={roleBadge[role] || 'brand'} size="sm">
              {t.roles[role] || role}
            </Badge>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="farmer-sidebar__nav">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={`farmer-sidebar__link ${isActive(item.path) ? 'farmer-sidebar__link--active' : ''}`}
            end={item.path === '/farmer/dashboard'}
            title={t.farmerNav[item.labelKey]}
          >
            <item.icon size={24} />
            {!collapsed && <span>{t.farmerNav[item.labelKey]}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="farmer-sidebar__footer">
        <button
          className="farmer-sidebar__link farmer-sidebar__logout"
          onClick={logout}
        >
          <LogOut size={24} />
          {!collapsed && <span>{t.common.logout}</span>}
        </button>
        {!collapsed && (
          <p className="farmer-sidebar__version">DHAAN v1.0 — PMFBY</p>
        )}
      </div>
    </aside>
  );
}
