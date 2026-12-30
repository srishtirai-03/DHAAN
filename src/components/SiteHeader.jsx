import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Search,
  Phone,
  ChevronDown,
  Menu,
  X,
  ExternalLink,
  Contrast,
  Globe,
  LogIn,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { useAuth } from '../context/AuthContext';
import { NAV_ITEMS } from '../data/navigation';
import { OFFICIAL_LINKS } from '../data/officialLinks';
import { GovLogoPlaceholder, DhaanLogo } from './PortalLogos';

export default function SiteHeader() {
  const {
    language,
    setLanguage,
    fontSize,
    setFontSize,
    highContrast,
    setHighContrast,
    setSearchOpen,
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
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Thin subtle national accent strip */}
      <div className="india-accent-bar" aria-hidden="true" />

      {/* 1. Utility Strip */}
      <div className="border-b border-[#A9B77B] bg-[#DCE8C3] text-[#24451F]">
        <div className="portal-container flex flex-wrap items-center justify-between gap-2 py-1.5 text-xs">
          <div className="flex items-center min-w-0">
            <a
              href={OFFICIAL_LINKS.indiaGov}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline whitespace-nowrap font-semibold text-[#24451F]"
            >
              भारत सरकार | Government of India
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            {/* Font size controls */}
            <div
              className="inline-flex items-center rounded border border-[#A9B77B] bg-white/75 overflow-hidden"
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
                  className={`px-2 py-0.5 font-semibold transition-colors ${
                    fontSize === btn.key
                      ? 'bg-[#4F7F2B] text-white'
                      : 'text-[#24451F] hover:bg-[#E9EFDA]'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Contrast toggle */}
            <button
              type="button"
              onClick={() => setHighContrast((prev) => !prev)}
              aria-pressed={highContrast}
              title="Toggle high contrast"
              className={`hidden sm:inline-flex items-center gap-1 rounded border px-2 py-0.5 transition-colors ${
                highContrast
                  ? 'border-[#4F7F2B] bg-[#4F7F2B] text-white font-semibold'
                  : 'border-[#A9B77B] bg-white/75 text-[#24451F] hover:bg-[#E9EFDA]'
              }`}
            >
              <Contrast className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Contrast</span>
            </button>

            {/* Language Selector */}
            <div
              className="inline-flex items-center gap-1 rounded border border-[#A9B77B] bg-white/75 px-1.5 py-0.5"
              aria-label="Language selector"
            >
              <Globe className="w-3.5 h-3.5 text-[#4F7F2B]" aria-hidden="true" />
              <label htmlFor="lang-select" className="sr-only">
                Select language
              </label>
              <select
                id="lang-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-xs font-semibold text-[#24451F] focus:outline-none cursor-pointer"
              >
                <option value="en" className="text-[#24451F]">English</option>
                <option value="hi" className="text-[#24451F]">हिन्दी</option>
              </select>
            </div>

            {/* Contact / Help */}
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1 text-[#24451F] hover:text-[#4F7F2B] font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#4F7F2B]" aria-hidden="true" />
              <span>{language === 'hi' ? 'सहायता' : 'Help'} 14447</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Branding Header */}
      <div className="border-b border-[#C8D3A8] bg-[#FFF8E5]">
        <div className="portal-container flex items-center justify-between gap-4 py-3">
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 group">
            <GovLogoPlaceholder />
            <div className="hidden sm:block h-11 w-px bg-[#C8D3A8]" aria-hidden="true" />
            <DhaanLogo />
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight leading-none text-[#24451F] group-hover:text-[#4F7F2B] transition-colors">
                DHAAN
              </h1>
              <p className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#24451F] leading-snug">
                Data-driven Holistic Agricultural Analytics Network
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#4F7F2B] leading-snug">
                किसान का विश्वास, विज्ञान का साथ।
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#24451F]/35 bg-white px-2.5 sm:px-3 py-2 text-sm text-[#24451F] hover:border-[#4F7F2B] hover:bg-[#E9EFDA] transition-colors"
              aria-label="Open portal search"
            >
              <Search className="w-4 h-4 text-[#4F7F2B]" aria-hidden="true" />
              <span className="hidden md:inline font-medium">
                {language === 'hi' ? 'खोजें...' : 'Search'}
              </span>
            </button>

            <Link
              to={user ? homePathForRole(user.role) : '/auth'}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#4F7F2B] px-3.5 py-2 text-sm font-bold text-[#FFFFFF] hover:bg-[#3E6621] transition-colors shadow-xs"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{user ? (language === 'hi' ? 'मेरा पोर्टल' : 'My Portal') : (language === 'hi' ? 'पोर्टल लॉगिन' : 'Portal Login')}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-[#C8D3A8] p-2 text-[#24451F] hover:bg-[#E9EFDA] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Primary Navigation Bar (Desktop) */}
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        className="hidden lg:block border-b border-[#A9B77B] bg-[#F5E9B5]"
      >
        <div className="portal-container">
          <ul className="flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isOpen = openDropdown === item.id;
              const isActive = isNavItemActive(item);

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
                      className={`inline-flex items-center gap-1 px-2.5 xl:px-3 py-3 text-[13px] xl:text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                        isActive
                          ? 'border-[#4F7F2B] bg-[#8DBB55] text-[#24451F]'
                          : 'border-transparent text-[#24451F] hover:bg-[#FFF8E5]/85 hover:text-[#4F7F2B]'
                      }`}
                    >
                      <span>{t(item.label)}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <NavLink
                      to={item.path}
                      className={`inline-flex items-center px-2.5 xl:px-3 py-3 text-[13px] xl:text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                        isActive
                          ? 'border-[#4F7F2B] bg-[#8DBB55] text-[#24451F]'
                          : 'border-transparent text-[#24451F] hover:bg-[#FFF8E5]/85 hover:text-[#4F7F2B]'
                      }`}
                    >
                      {t(item.label)}
                    </NavLink>
                  )}

                  {hasChildren && isOpen && (
                    <div className="absolute left-0 top-full z-50 min-w-[230px] rounded-b-lg border border-t-0 border-[#C8D3A8] bg-white py-1.5 shadow-lg">
                      {item.children.map((sub) =>
                        sub.external ? (
                          <a
                            key={t(sub.label)}
                            href={sub.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-2 px-4 py-2 text-sm text-[#24451F] hover:bg-[#E9EFDA] hover:text-[#24451F] transition-colors"
                          >
                            <span>{t(sub.label)}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-[#4D6648] shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            key={t(sub.label)}
                            to={sub.path}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2 text-sm text-[#24451F] hover:bg-[#E9EFDA] hover:text-[#24451F] transition-colors"
                          >
                            {t(sub.label)}
                          </Link>
                        )
                      )}
                    </div>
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
          className="lg:hidden border-b border-[#C8D3A8] bg-white max-h-[75vh] overflow-y-auto"
        >
          <ul className="divide-y divide-[#E9EFDA]">
            {NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const expanded = mobileExpanded === item.id;
              return (
                <li key={item.id}>
                  {hasChildren ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(expanded ? null : item.id)}
                        aria-expanded={expanded}
                        className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-[#24451F] hover:bg-[#E9EFDA]"
                      >
                        <span>{t(item.label)}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                      {expanded && (
                        <ul className="bg-[#FFF8E5] py-1">
                          {item.children.map((sub) => (
                            <li key={t(sub.label)}>
                              {sub.external ? (
                                <a
                                  href={sub.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between px-7 py-2.5 text-sm text-[#24451F] hover:bg-[#E9EFDA]"
                                >
                                  <span>{t(sub.label)}</span>
                                  <ExternalLink className="w-3.5 h-3.5 text-[#4D6648]" />
                                </a>
                              ) : (
                                <Link
                                  to={sub.path}
                                  className="block px-7 py-2.5 text-sm text-[#24451F] hover:bg-[#E9EFDA]"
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
                        `block px-4 py-3 text-sm font-semibold ${
                          isActive
                            ? 'bg-[#8DBB55] text-[#24451F]'
                            : 'text-[#24451F] hover:bg-[#F5E9B5]'
                        }`
                      }
                    >
                      {t(item.label)}
                    </NavLink>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="p-4 border-t border-[#C8D3A8] bg-[#FFF8E5]">
            <Link
              to="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#4F7F2B] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Krishi Rakshak Helpline: 14447</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
