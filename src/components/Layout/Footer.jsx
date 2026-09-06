import { Link } from 'react-router-dom';
import { Sprout, Leaf } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Insurance Schemes', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Farming Map', href: '#farming-map' },
  { label: 'Stakeholders', href: '#stakeholders' },
  { label: 'Impact', href: '#impact' },
];

export default function Footer() {
  const scrollTo = (href) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="dhaan-footer">
      <div className="dhaan-footer__inner">
        {/* Brand */}
        <div className="dhaan-footer__brand">
          <Link to="/" className="dhaan-footer__logo">
            <Sprout size={36} strokeWidth={2.2} />
            <span>DHAAN</span>
          </Link>
          <p className="dhaan-footer__tagline">
            <Leaf size={16} />
            Better Data &bull; Safer Harvests &bull; Brighter Futures
          </p>
          <p className="dhaan-footer__desc">
            Digital Harvest Assessment &amp; AI-powered Insurance Network — Empowering Indian farmers through technology and trust.
          </p>
        </div>

        {/* Quick Links */}
        <div className="dhaan-footer__links-section">
          <h4>Quick Links</h4>
          <ul className="dhaan-footer__links">
            {footerLinks.map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact / Info */}
        <div className="dhaan-footer__info-section">
          <h4>About DHAAN</h4>
          <p>A PMFBY initiative for transparent, AI-assisted crop insurance with mandatory human verification at every stage.</p>
          <p className="dhaan-footer__note">
            All insurance decisions involve field agent verification — AI assists, humans decide.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="dhaan-footer__bottom">
        <p>&copy; 2025 DHAAN — Ministry of Agriculture &amp; Farmers Welfare. All rights reserved.</p>
      </div>
    </footer>
  );
}
