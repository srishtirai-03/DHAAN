import { Link } from 'react-router-dom';
import { ExternalLink, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/officialLinks';
import { GovLogoPlaceholder, DhaanLogo } from './PortalLogos';

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[#204B37] bg-[#204B37] text-[#FFFFFF]">
      <div className="portal-container pt-14 pb-20 sm:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: About */}
          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#B8CEB5] mb-5 pb-2 border-b border-[#FFFFFF]/15">
              About
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/85">
              <li>
                <Link to="/about" className="hover:text-[#B8CEB5] hover:underline transition-colors">
                  About PMFBY
                </Link>
              </li>
              <li>
                <Link to="/rwbcis" className="hover:text-[#B8CEB5] hover:underline transition-colors">
                  About RWBCIS
                </Link>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.rwbcisGuidelinesPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>RWBCIS Guidelines (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.operationalGuidelinesPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Operational Guidelines (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.insuranceCompanies}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Insurance Company Directory</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Official Graphical Dashboard</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Important Links */}
          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#B8CEB5] mb-5 pb-2 border-b border-[#FFFFFF]/15">
              Important Links
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/85">
              <li>
                <a
                  href={OFFICIAL_LINKS.ministryAgri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Ministry of Agriculture</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.indiaGov}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Government of India</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.digitalIndia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Digital India</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.soilHealthCard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Soil Health Card</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.enam}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>e-NAM Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Help */}
          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#B8CEB5] mb-5 pb-2 border-b border-[#FFFFFF]/15">
              Help
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/85">
              <li>
                <a
                  href={OFFICIAL_LINKS.faq}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>FAQs (Official)</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link to="/tutorials" className="hover:text-[#B8CEB5] hover:underline transition-colors">
                  Tutorials & Learning Centre
                </Link>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.contact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Contact Us (Official)</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.krph}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Grievance Redressal (KRPH)</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={`tel:${OFFICIAL_LINKS.helplineNumber}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#792E46] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#FFFFFF] hover:bg-[#5E2135] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>Helpline: 14447</span>
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#FFFFFF]/70 hover:text-[#B8CEB5] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>WhatsApp Support: +91 7065514447</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Policies */}
          <div>
            <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#B8CEB5] mb-5 pb-2 border-b border-[#FFFFFF]/15">
              Policies
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/85">
              <li>
                <a
                  href={OFFICIAL_LINKS.privacyPolicy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Privacy Policy</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.websitePolicy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Website Policies & Terms</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.copyrightPolicy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Copyright Policy</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.accessibility}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Accessibility Statement</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.sitemap}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#B8CEB5] hover:underline"
                >
                  <span>Official Sitemap</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Attribution notice */}
        <div className="mt-12 rounded-sm border border-[#FFFFFF]/15 bg-[#FFFFFF]/5 px-4 py-3.5 text-xs leading-relaxed text-[#FFFFFF]/85 flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-[#B8CEB5] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
          <p>
            <strong className="text-[#FFFFFF]">DHAAN</strong> is an independent agricultural analytics and crop-insurance
            assistance platform. Government crop insurance schemes referenced on this platform—such
            as <strong className="text-[#FFFFFF]">Pradhan Mantri Fasal Bima Yojana (PMFBY)</strong> and{' '}
            <strong className="text-[#FFFFFF]">Restructured Weather-Based Crop Insurance Scheme (RWBCIS)</strong>—are
            administered by the Ministry of Agriculture and Farmers Welfare, Government of India.
            Official scheme applications and live records run directly on{' '}
            <a
              href={OFFICIAL_LINKS.pmfbyHome}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-medium text-[#B8CEB5]"
            >
              https://pmfby.gov.in/
            </a>
            .
          </p>
        </div>

        {/* Branding and copyright row */}
        <div className="mt-8 pt-6 border-t border-[#FFFFFF]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <GovLogoPlaceholder compact />
            <DhaanLogo compact />
            <div className="text-left">
              <p className="font-serif-editorial text-xl font-medium text-[#FFFFFF] leading-none">
                DHAAN
              </p>
              <p className="mt-1 text-xs text-[#FFFFFF]/70">
                Data-driven Holistic Agricultural Analytics Network
              </p>
              <p className="text-xs font-medium text-[#B8CEB5]">
                किसान का विश्वास, विज्ञान का साथ।
              </p>
            </div>
          </div>

          <div className="text-xs text-[#FFFFFF]/80 text-center sm:text-right">
            <p>© 2026 DHAAN. All rights reserved.</p>
            <p className="mt-0.5 text-[#FFFFFF]/60">
              Map data © OpenStreetMap contributors • Official PMFBY & RWBCIS resources linked directly.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
