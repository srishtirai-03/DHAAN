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
    <div className="min-h-screen flex flex-col bg-[#FFF8E5] text-[#24451F]">
      {/* Thin national accent strip */}
      <div className="india-accent-bar" aria-hidden="true" />

      {/* Top Header matching PMFBY portal design language */}
      <header className="sticky top-0 z-40 border-b border-[#C8D3A8] bg-white shadow-xs">
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              aria-label="Toggle sidebar navigation"
              className="lg:hidden rounded-lg border border-[#C8D3A8] p-2 text-[#24451F] hover:bg-[#F5E9B5]"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link to="/" className="flex items-center gap-2.5 min-w-0">
              <GovLogoPlaceholder compact />
              <DhaanLogo compact />
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-bold text-[#24451F] truncate leading-tight">
                  {portalTitle}
                </p>
                <p className="text-[11px] text-[#4D6648] truncate">{portalSubtitle}</p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] px-2.5 py-1.5 text-xs font-semibold text-[#24451F] hover:bg-[#F5E9B5]"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Public Portal</span>
            </Link>

            <div className="inline-flex items-center gap-1 rounded-lg border border-[#C8D3A8] px-2 py-1">
              <Globe className="w-3.5 h-3.5 text-[#4F7F2B]" />
              <select
                aria-label="Portal language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs font-semibold text-[#24451F] focus:outline-none cursor-pointer"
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
                className="relative rounded-lg border border-[#C8D3A8] p-2 text-[#24451F] hover:bg-[#F5E9B5]"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B87578] px-1 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-xl border border-[#C8D3A8] bg-white shadow-xl z-50 overflow-hidden">
                  <div className="border-b border-[#F5E9B5] bg-[#F5E9B5] px-4 py-2.5 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#24451F]">Notifications ({notifications.length})</span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-[#4F7F2B] font-semibold"
                    >
                      Close
                    </button>
                  </div>
                  <ul className="max-h-64 overflow-y-auto divide-y divide-[#F5E9B5] portal-scroll">
                    {notifications.length === 0 ? (
                      <li className="p-4 text-xs text-[#4D6648] text-center">No notifications yet.</li>
                    ) : (
                      notifications.map((n) => (
                        <li key={n.id} className={`p-3 text-xs ${n.read ? 'bg-white' : 'bg-[#F5E9B5]/50'}`}>
                          <p className="font-bold text-[#24451F]">{n.title}</p>
                          <p className="mt-0.5 text-[#4D6648] leading-snug">{n.message}</p>
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              )}
            </div>

            <div className="hidden md:flex items-center gap-2 border-l border-[#C8D3A8] pl-2.5">
              <UserCircle2 className="w-7 h-7 text-[#4F7F2B]" />
              <div className="text-left leading-tight">
                <p className="text-xs font-bold text-[#24451F]">{user?.name}</p>
                <p className="text-[10px] font-medium text-[#4D6648]">
                  {ROLE_LABELS[user?.role] || user?.role}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-lg border border-[#A9B77B] bg-[#E9EFDA] px-3 py-1.5 text-xs font-semibold text-[#24451F] hover:bg-[#8DBB55] transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Sidebar Overlay (Mobile) */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-[#24451F]/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar Navigation */}
        <aside
          className={`fixed lg:sticky top-0 lg:top-[61px] left-0 z-40 lg:z-10 h-full lg:h-[calc(100vh-61px)] w-64 shrink-0 border-r border-[#A9B77B] bg-[#E9EFDA] text-[#24451F] transition-transform duration-200 flex flex-col ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="px-4 py-3 border-b border-[#A9B77B] flex items-center justify-between lg:hidden">
            <span className="text-sm font-bold text-[#24451F]">{portalTitle}</span>
            <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar" className="text-[#24451F]">
              <X className="w-5 h-5" />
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
                  className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#8DBB55] text-[#24451F] font-bold shadow-xs border border-[#4F7F2B]/30'
                      : 'text-[#24451F] hover:bg-[#DCE8C3]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                  {item.badge > 0 && (
                    <span
                      className={`ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        isActive ? 'bg-[#4F7F2B] text-white' : 'bg-[#B87578] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-[#A9B77B] p-3.5 text-[11px] text-[#3D5938] flex items-start gap-2 bg-[#DCE8C3]/60">
            <ShieldCheck className="w-4 h-4 text-[#4F7F2B] shrink-0 mt-0.5" />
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
