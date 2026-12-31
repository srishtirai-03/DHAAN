import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  ChevronDown,
  Menu,
  X,
  ExternalLink,
  Globe,
  LogIn,
  Home,
  Info,
  Sprout,
  FileText,
  BarChart3,
  FileBarChart2,
  Handshake,
  LifeBuoy,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { useAuth } from '../context/AuthContext';
import { NAV_ITEMS } from '../data/navigation';
import { OFFICIAL_LINKS } from '../data/officialLinks';
import { GovLogoPlaceholder, DhaanLogo } from './PortalLogos';
import SearchExpand from './SearchExpand';
import { MagneticButton, OriginAwareMenu, SquashToggle } from './MotionPrimitives';

const NAV_ICONS = {
  home: Home,
  about: Info,
  'farmer-corner': Sprout,
  documents: FileText,
  dashboard: BarChart3,
  reports: FileBarChart2,
  partners: Handshake,
  related: ExternalLink,
  help: LifeBuoy,
};

export default function SiteHeader() {
  const {
    language,
    setLanguage,
    fontSize,
    setFontSize,
    highContrast,
    setHighContrast,
    t,
  } = usePortal();
  const { user, homePathForRole } = useAuth();

  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navRef = useRef(null);
  const location = useLocation();

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search, location.hash]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isNavItemActive = (item) => {
    if (item.path === '/') return location.pathname === '/';
    if (item.id === 'reports') return location.pathname === '/dashboard' && location.hash === '#reports';
    if (item.id === 'dashboard') return location.pathname === '/dashboard' && location.hash !== '#reports';
    if (item.id === 'related') return false;
    return location.pathname === item.path;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-b border-[#C9D8C7]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Thin subtle national accent strip */}
      <div className="india-accent-bar" aria-hidden="true" />

      {/* 1. Utility Strip */}
      <div className="border-b border-[#204B37]/12 bg-[#B8CEB5]/35 text-[#204B37]">
        <div className="portal-container flex flex-wrap items-center justify-between gap-2 py-1.5 text-xs">
          <div className="flex items-center min-w-0">
            <a
              href={OFFICIAL_LINKS.indiaGov}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline whitespace-nowrap font-medium tracking-wide text-[#204B37]"
            >
              भारत सरकार | Government of India
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            {/* Font size controls */}
            <div
              className="inline-flex items-center rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] overflow-hidden"
              role="group"
              aria-label="Text size adjustment"
            >
              {[
                { key: 'sm', label: 'A-', title: 'Decrease text size' },
                { key: 'md', label: 'A', title: 'Default text size' },
                { key: 'lg', label: 'A+', title: 'Increase text size' },
              ].map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setFontSize(btn.key)}
                  title={btn.title}
                  aria-pressed={fontSize === btn.key}
                  className={`px-2 py-0.5 font-medium transition-colors ${
                    fontSize === btn.key
                      ? 'bg-[#204B37] text-[#FFFFFF]'
                      : 'text-[#204B37] hover:bg-[#FFFFFF]'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Contrast Toggle Squash */}
            <div className="hidden sm:inline-flex items-center gap-1.5 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-2 py-0.5 text-[#204B37]">
              <SquashToggle
                size="sm"
                checked={highContrast}
                onChange={setHighContrast}
                ariaLabel="Toggle high contrast"
                label="Contrast"
              />
            </div>

            {/* Language Selector */}
            <div
              className="inline-flex items-center gap-1 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-1.5 py-0.5"
              aria-label="Language selector"
            >
              <Globe className="w-3.5 h-3.5 text-[#204B37]" strokeWidth={1.5} aria-hidden="true" />
              <label htmlFor="lang-select" className="sr-only">
                Select language
              </label>
              <select
                id="lang-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs font-medium text-[#204B37] focus:outline-none cursor-pointer"
              >
                <option value="en" className="text-[#204B37]">English</option>
                <option value="hi" className="text-[#204B37]">हिन्दी</option>
              </select>
            </div>

            {/* Contact / Help */}
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1 text-[#204B37] hover:text-[#204B37] font-medium transition-colors pl-2 border-l border-[#204B37]/15"
            >
              <Phone className="w-3.5 h-3.5 text-[#792E46]" strokeWidth={1.5} aria-hidden="true" />
              <span>{language === 'hi' ? 'सहायता' : 'Help'} 14447</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Branding Header */}
      <div className="border-b border-[#204B37]/12 bg-[#FFFFFF]">
        <div className="portal-container flex items-center justify-between gap-4 py-3.5">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 group">
            <GovLogoPlaceholder />
            <div className="hidden sm:block h-10 w-px bg-[#204B37]/15" aria-hidden="true" />
            <DhaanLogo />
            <div className="min-w-0">
              <h1 className="font-serif-editorial text-2xl sm:text-[1.75rem] font-semibold tracking-tight leading-none text-[#204B37] group-hover:text-[#204B37] transition-colors">
                DHAAN
              </h1>
              <p className="mt-1 text-[11px] sm:text-xs font-normal tracking-wide text-[#204B37]/80 leading-snug">
                Data-driven Holistic Agricultural Analytics Network
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#204B37] leading-snug">
                किसान का विश्वास, विज्ञान का साथ।
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2.5 shrink-0">
            <SearchExpand />

            <MagneticButton
              as={Link}
              to={user ? homePathForRole(user.role) : '/auth'}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-sm bg-[#204B37] px-4 py-2 text-xs sm:text-sm font-medium tracking-wide text-[#FFFFFF] hover:bg-[#183829] transition-colors"
            >
              <LogIn className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              <span>{user ? (language === 'hi' ? 'मेरा पोर्टल' : 'My Portal') : (language === 'hi' ? 'पोर्टल लॉगिन' : 'Portal Login')}</span>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden items-center justify-center rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-2 text-[#204B37] hover:bg-[#FFFFFF] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Primary Navigation Bar (Desktop) */}
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className="hidden lg:block bg-[#FFFFFF]"
      >
        <div className="portal-container">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.id;
              const isActive = isNavItemActive(item);
              const NavIcon = NAV_ICONS[item.id] || Info;

              return (
                <li
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.id)}
                  onMouseLeave={() => hasChildren && setOpenDropdown(null)}
                >
                  {hasChildren ? (
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-3 text-[12px] xl:text-[13px] tracking-wide whitespace-nowrap border-b-2 transition-colors ${
                        isActive
                          ? 'border-[#792E46] bg-[#B8CEB5]/45 text-[#204B37] font-semibold'
                          : 'border-transparent text-[#204B37] font-medium hover:bg-[#B8CEB5]/25 hover:border-[#6F9272]'
                      }`}
                    >
                      <NavIcon className="w-3.5 h-3.5 shrink-0 opacity-75" strokeWidth={1.5} aria-hidden="true" />
                      <span>{t(item.label)}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform opacity-70 ${isOpen ? 'rotate-180' : ''}`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <NavLink
                      to={item.path}
                      className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-3 text-[12px] xl:text-[13px] tracking-wide whitespace-nowrap border-b-2 transition-colors ${
                        isActive
                          ? 'border-[#792E46] bg-[#B8CEB5]/45 text-[#204B37] font-semibold'
                          : 'border-transparent text-[#204B37] font-medium hover:bg-[#B8CEB5]/25 hover:border-[#6F9272]'
                      }`}
                    >
                      <NavIcon className="w-3.5 h-3.5 shrink-0 opacity-75" strokeWidth={1.5} aria-hidden="true" />
                      <span>{t(item.label)}</span>
                    </NavLink>
                  )}

                  {hasChildren && (
                    <OriginAwareMenu
                      open={isOpen}
                      origin="top-left"
                      className="absolute left-0 top-full z-50 min-w-[235px] rounded-b-sm border border-[#C9D8C7] border-t-0 bg-[#FFFFFF] py-1.5"
                    >
                      {item.children.map((sub) =>
                        sub.external ? (
                          <a
                            key={t(sub.label)}
                            href={sub.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-2 px-4 py-2 text-sm text-[#204B37] hover:bg-[#FFFFFF]/60 hover:text-[#204B37] transition-colors"
                          >
                            <span>{t(sub.label)}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#6F9272] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            key={t(sub.label)}
                            to={sub.path}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2 text-sm text-[#204B37] hover:bg-[#FFFFFF]/60 hover:text-[#204B37] transition-colors"
                          >
                            {t(sub.label)}
                          </Link>
                        )
                      )}
                    </OriginAwareMenu>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#C9D8C7] bg-[#FFFFFF] max-h-[75vh] overflow-y-auto"
        >
          <ul className="divide-y divide-[#C9D8C7]/60">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const expanded = mobileExpanded === item.id;
              const NavIcon = NAV_ICONS[item.id] || Info;
              return (
                <li key={item.id}>
                  {hasChildren ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(expanded ? null : item.id)}
                        aria-expanded={expanded}
                        className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-[#204B37] hover:bg-[#FFFFFF]/50"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <NavIcon className="w-4 h-4 text-[#204B37] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                          <span>{t(item.label)}</span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </button>
                      {expanded && (
                        <ul className="bg-[#FFFFFF]/40 py-1 border-t border-[#C9D8C7]/50">
                          {item.children.map((sub) => (
                            <li key={t(sub.label)}>
                              {sub.external ? (
                                <a
                                  href={sub.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between px-7 py-2.5 text-sm text-[#204B37] hover:bg-[#FFFFFF]"
                                >
                                  <span>{t(sub.label)}</span>
                                  <ExternalLink className="w-3.5 h-3.5 text-[#6F9272]" strokeWidth={1.5} />
                                </a>
                              ) : (
                                <Link
                                  to={sub.path}
                                  className="block px-7 py-2.5 text-sm text-[#204B37] hover:bg-[#FFFFFF]"
                                >
                                  {t(sub.label)}
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 px-4 py-3 text-sm font-medium ${
                          isActive
                            ? 'bg-[#FFFFFF] text-[#204B37] font-semibold'
                            : 'text-[#204B37] hover:bg-[#FFFFFF]/50'
                        }`
                      }
                    >
                      <NavIcon className="w-4 h-4 text-[#204B37] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <span>{t(item.label)}</span>
                    </NavLink>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="p-4 border-t border-[#C9D8C7] bg-[#FFFFFF]">
            <Link
              to="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#183829] transition-colors"
            >
              <Phone className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              <span>Krishi Rakshak Helpline: 14447</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
