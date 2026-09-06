import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, FileSearch, MessageSquareWarning, Wheat,
  IndianRupee, ChevronLeft, LogOut, Landmark
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';

const navItems = [
  { key: 'dashboard', path: '/govt/dashboard', icon: LayoutDashboard },
  { key: 'policy', path: '/govt/policy', icon: FileSearch },
  { key: 'grievances', path: '/govt/grievances', icon: MessageSquareWarning },
  { key: 'cropIntel', path: '/govt/crop-intel', icon: Wheat },
  { key: 'budget', path: '/govt/budget', icon: IndianRupee },
];

export default function GovSidebar({ collapsed, onToggle }) {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <aside className={`gov-sidebar ${collapsed ? 'gov-sidebar--collapsed' : ''}`}>
      {/* Brand */}
      <div className="gov-sidebar__brand">
        <div className="gov-sidebar__logo">
          <Landmark size={28} />
          {!collapsed && <span className="gov-sidebar__logo-text">DHAAN GOV</span>}
        </div>
        <button className="gov-sidebar__toggle" onClick={onToggle} aria-label="Toggle sidebar">
          <ChevronLeft size={20} className={collapsed ? 'rotate-180' : ''} />
        </button>
      </div>

      {/* User */}
      {!collapsed && (
        <div className="gov-sidebar__user">
          <div className="gov-sidebar__avatar">
            {user?.name?.charAt(0) || 'G'}
          </div>
          <div className="gov-sidebar__user-info">
            <span className="gov-sidebar__user-name">{user?.name}</span>
            <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>{t.roles.government}</span>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="gov-sidebar__nav">
        {navItems.map(item => (
          <NavLink
            key={item.key}
            to={item.path}
            className={({ isActive }) =>
              `gov-sidebar__link ${isActive ? 'gov-sidebar__link--active' : ''}`
            }
            title={t.govNav[item.key]}
          >
            <item.icon size={22} />
            {!collapsed && <span>{t.govNav[item.key]}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="gov-sidebar__footer">
        <button className="gov-sidebar__link gov-sidebar__logout" onClick={handleLogout}>
          <LogOut size={22} />
          {!collapsed && <span>{t.common.logout}</span>}
        </button>
        {!collapsed && <p className="gov-sidebar__version">DHAAN Gov v1.0</p>}
      </div>
    </aside>
  );
}
