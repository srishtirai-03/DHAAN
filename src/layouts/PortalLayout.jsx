import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  LogOut,
  Bell,
  Home,
  Globe,
  ShieldCheck,
  UserCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { usePortal } from '../context/PortalContext';
import { GovLogoPlaceholder, DhaanLogo } from '../components/PortalLogos';
import DhaanChatbot from '../components/DhaanChatbot';
import { OriginAwareMenu } from '../components/MotionPrimitives';

const ROLE_LABELS = {
  owner_farmer: 'Owner Farmer',
  renter_farmer: 'Renter Farmer',
  farm_assistant: 'Farm Assistant',
  admin: 'DHAAN Administrator',
  gov_officer: 'Government Officer (DHAAN GOV)',
};

export default function PortalLayout({
  portalTitle,
  portalSubtitle,
  navItems,
  activeKey,
  onSelect,
  notifications = [],
  children,
}) {
  const { user, logout } = useAuth();
  const { language, setLanguage } = usePortal();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleLogout = async () => {
    await logout();
    navigate('/auth');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#204B37]">
      {/* Thin national accent strip */}
      <div className="india-accent-bar" aria-hidden="true" />

      {/* Top Header matching Lowfield editorial design language */}
      <header className="sticky top-0 z-40 border-b border-[#C9D8C7] bg-[#FFFFFF]">
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              aria-label="Toggle sidebar navigation"
              className="lg:hidden rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-2 text-[#204B37] hover:bg-[#FFFFFF]"
            >
              {sidebarOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>

            <Link to="/" className="flex items-center gap-2.5 min-w-0">
              <GovLogoPlaceholder compact />
              <DhaanLogo compact />
              <div className="min-w-0">
                <p className="font-serif-editorial text-lg font-medium text-[#204B37] truncate leading-tight">
                  {portalTitle}
                </p>
                <p className="text-[11px] text-[#6F9272] truncate">{portalSubtitle}</p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-medium text-[#204B37] hover:border-[#204B37] hover:text-[#204B37]"
            >
              <Home className="w-3.5 h-3.5 text-[#204B37]" strokeWidth={1.5} />
              <span>Public Portal</span>
            </Link>

            <div className="inline-flex items-center gap-1 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-2 py-1">
              <Globe className="w-3.5 h-3.5 text-[#204B37]" strokeWidth={1.5} />
              <select
                aria-label="Portal language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs font-medium text-[#204B37] focus:outline-none cursor-pointer"
              >
                <option value="en">EN</option>
                <option value="hi">हिन्दी</option>
              </select>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((o) => !o)}
                aria-label="View notifications"
                className="relative rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-2 text-[#204B37] hover:border-[#204B37]"
              >
                <Bell className="w-4 h-4" strokeWidth={1.5} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-sm bg-[#792E46] px-1 text-[10px] font-semibold text-[#FFFFFF]">
                    {unreadCount}
                  </span>
                )}
              </button>
              <OriginAwareMenu
                open={notifOpen}
                origin="top-right"
                className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] z-50 overflow-hidden"
              >
                <div className="border-b border-[#C9D8C7] bg-[#FFFFFF] px-4 py-2.5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#204B37]">Notifications ({notifications.length})</span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    className="text-xs text-[#204B37] font-medium hover:underline"
                  >
                    Close
                  </button>
                </div>
                <ul className="max-h-64 overflow-y-auto divide-y divide-[#C9D8C7]/50 portal-scroll">
                  {notifications.length === 0 ? (
                    <li className="p-4 text-xs text-[#6F9272] text-center">No notifications yet.</li>
                  ) : (
                    notifications.map((n) => (
                      <li key={n.id} className={`p-3 text-xs ${n.read ? 'bg-[#FFFFFF]' : 'bg-[#FFFFFF]/50'}`}>
                        <p className="font-semibold text-[#204B37]">{n.title}</p>
                        <p className="mt-0.5 text-[#204B37]/75 leading-snug">{n.message}</p>
                      </li>
                    ))
                  )}
                </ul>
              </OriginAwareMenu>
            </div>

            <div className="hidden md:flex items-center gap-2 border-l border-[#204B37]/15 pl-2.5">
              <UserCircle2 className="w-7 h-7 text-[#204B37]" strokeWidth={1.5} />
              <div className="text-left leading-tight">
                <p className="text-xs font-semibold text-[#204B37]">{user?.name}</p>
                <p className="text-[10px] font-medium text-[#6F9272]">
                  {ROLE_LABELS[user?.role] || user?.role}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#204B37] hover:border-[#204B37] hover:text-[#204B37] transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Sidebar Overlay (Mobile) */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-[#204B37]/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar Navigation */}
        <aside
          className={`fixed lg:sticky top-0 lg:top-[61px] left-0 z-40 lg:z-10 h-full lg:h-[calc(100vh-61px)] w-64 shrink-0 border-r border-[#C9D8C7] bg-[#FFFFFF] text-[#204B37] transition-transform duration-200 flex flex-col ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="px-4 py-3 border-b border-[#C9D8C7] flex items-center justify-between lg:hidden">
            <span className="font-serif-editorial text-base font-medium text-[#204B37]">{portalTitle}</span>
            <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar" className="text-[#204B37]">
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-1 portal-scroll" aria-label="Portal navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    onSelect(item.key);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 rounded-sm px-3 py-2.5 text-left text-sm transition-colors ${
                    isActive
                      ? 'bg-[#204B37] text-[#FFFFFF] font-medium'
                      : 'text-[#204B37] font-normal hover:bg-[#FFFFFF]/70 hover:text-[#204B37]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                  {item.badge > 0 && (
                    <span
                      className={`ml-auto rounded-sm px-1.5 py-0.5 text-[10px] font-semibold ${
                        isActive ? 'bg-[#FFFFFF] text-[#204B37]' : 'bg-[#792E46] text-[#FFFFFF]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-[#C9D8C7] p-3.5 text-[11px] text-[#6F9272] flex items-start gap-2 bg-[#FFFFFF]">
            <ShieldCheck className="w-4 h-4 text-[#204B37] shrink-0 mt-0.5" strokeWidth={1.5} />
            <span>Role-protected session • Helpline 14447</span>
          </div>
        </aside>

        {/* Main Workspace */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 pb-24">
          <div className="max-w-[1280px] mx-auto space-y-6">{children}</div>
        </main>
      </div>

      {/* Global DHAAN AI Assistant */}
      <DhaanChatbot />
    </div>
  );
}
