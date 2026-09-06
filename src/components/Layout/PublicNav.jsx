import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sprout, Menu, X } from 'lucide-react';
import Button from '../ui/Button';

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'Insurance Schemes', href: '#features' },
  { label: 'How DHAAN Works', href: '#how-it-works' },
  { label: 'Farming Map', href: '#farming-map' },
  { label: 'Stakeholders', href: '#stakeholders' },
  { label: 'Features', href: '#features' },
  { label: 'Impact', href: '#impact' },
  { label: '3D Crops', href: '#crop-3d' },
];

export default function PublicNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="public-nav" aria-label="Main navigation">
      <div className="public-nav__inner">
        {/* Logo */}
        <Link to="/" className="public-nav__logo" aria-label="DHAAN Home">
          <Sprout size={32} strokeWidth={2.2} />
          <span className="public-nav__logo-text">DHAAN</span>
        </Link>

        {/* Desktop nav links */}
        <ul className="public-nav__links">
          {navItems.map(item => (
            <li key={item.label}>
              <a
                href={item.href}
                className="public-nav__link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Login button */}
        <div className="public-nav__actions">
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/login')}
          >
            Login
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="public-nav__hamburger"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="public-nav__mobile">
          <ul className="public-nav__mobile-links">
            {navItems.map(item => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="public-nav__mobile-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="public-nav__mobile-actions">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => {
                setMobileOpen(false);
                navigate('/login');
              }}
            >
              Login
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
