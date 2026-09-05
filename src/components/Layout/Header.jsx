import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bell, LogOut } from "lucide-react";
import { useApp } from "../../context/AppContext";

const pageTitles = {
  "/admin/dashboard": "Dashboard",
  "/admin": "Dashboard",
  "/admin/farmers": "Farmers",
  "/admin/insurance": "Insurance",
  "/admin/discrepancies": "Discrepancies",
  "/admin/agents": "Field Agents",
  "/admin/verification": "Verification",
  "/admin/reports": "Reports",
};

function getPageTitle(pathname) {
  if (pageTitles[pathname]) return pageTitles[pathname];
  if (pathname.startsWith("/admin/farmers/")) return "Farmer Details";
  if (pathname.startsWith("/admin/insurance/")) return "Insurance Details";
  if (pathname.startsWith("/admin/discrepancies/")) return "Ticket Details";
  if (pathname.match(/\/admin\/verification\/[^/]+\/result/)) return "Verification Result";
  if (pathname.startsWith("/admin/verification/")) return "Field Verification";
  if (pathname.startsWith("/admin/reports/")) return "Verification Report";
  return "DHAAN Admin";
}

export default function Header() {
  const { notifications, markNotificationRead, user, logout } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const title = getPageTitle(location.pathname);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <header className="header">
      <h1 className="header-title">{title}</h1>

      <div className="header-actions">
        {/* Notification bell */}
        <div ref={dropdownRef} style={{ position: "relative" }}>
          <button
            className="header-notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            title="Notifications"
          >
            <Bell size={22} />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-dropdown-header">
                Notifications ({unreadCount} unread)
              </div>
              <div className="notification-dropdown-list">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`notification-item ${!n.read ? "unread" : ""}`}
                    onClick={() => markNotificationRead(n.id)}
                  >
                    <p className="notification-item-message">{n.message}</p>
                    <p className="notification-item-time">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User */}
        <div className="header-user">
          <div className="header-user-avatar">
            {user?.name?.charAt(0) || "A"}
          </div>
          <div className="header-user-info">
            <span className="header-user-name">{user?.name || "Admin"}</span>
            <span className="header-user-role">{user?.role || "Admin"}</span>
          </div>
        </div>

        <button className="btn btn-sm btn-secondary" onClick={handleLogout} title="Logout">
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}
