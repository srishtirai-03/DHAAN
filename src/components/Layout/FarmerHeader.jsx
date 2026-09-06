import { useLocation } from 'react-router-dom';
import { Bell, Globe, Menu } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getFarmerIdForUser, farmerNotifications } from '../../data/farmerMockData';

const pageTitles = {
  '/farmer/dashboard': 'dashboard',
  '/farmer': 'dashboard',
  '/farmer/insurance': 'insurance',
  '/farmer/timeline': 'timeline',
  '/farmer/crops': 'crops',
  '/farmer/profile': 'profile',
};

export default function FarmerHeader({ onMenuToggle }) {
  const { user } = useAuth();
  const { t, toggleLanguage, isHindi } = useLanguage();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);

  const farmerId = getFarmerIdForUser(user?.username);
  const notifications = farmerNotifications[farmerId] || [];
  const unreadCount = notifications.filter(n => !n.read).length;

  const titleKey = pageTitles[location.pathname] || 'dashboard';
  const pageTitle = t.farmerNav[titleKey] || 'Dashboard';

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="farmer-header">
      <div className="farmer-header__left">
        <button
          className="farmer-header__menu-btn"
          onClick={onMenuToggle}
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </button>
        <h1 className="farmer-header__title">{pageTitle}</h1>
      </div>

      <div className="farmer-header__right">
        {/* Language toggle */}
        <button
          className="farmer-header__lang-btn"
          onClick={toggleLanguage}
          title={isHindi ? 'Switch to English' : 'हिन्दी में बदलें'}
        >
          <Globe size={20} />
          <span>{t.common.language}</span>
        </button>

        {/* Notifications */}
        <div ref={dropdownRef} style={{ position: 'relative' }}>
          <button
            className="farmer-header__notif-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            title="Notifications"
          >
            <Bell size={22} />
            {unreadCount > 0 && (
              <span className="farmer-header__notif-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className="farmer-header__notif-dropdown">
              <div className="farmer-header__notif-header">
                Notifications ({unreadCount} unread)
              </div>
              <div className="farmer-header__notif-list">
                {notifications.length === 0 ? (
                  <p className="farmer-header__notif-empty">No notifications</p>
                ) : (
                  notifications.map(n => (
                    <div
                      key={n.id}
                      className={`farmer-header__notif-item ${!n.read ? 'farmer-header__notif-item--unread' : ''}`}
                    >
                      <p className="farmer-header__notif-msg">{n.message}</p>
                      <p className="farmer-header__notif-time">{n.time}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User avatar */}
        <div className="farmer-header__user">
          <div className="farmer-header__avatar">
            {user?.name?.charAt(0) || 'F'}
          </div>
        </div>
      </div>
    </header>
  );
}
