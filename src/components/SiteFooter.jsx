import { Link } from 'react-router-dom';
import { ExternalLink, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/officialLinks';
import { GovLogoPlaceholder, DhaanLogo } from './PortalLogos';

export default function SiteFooter() {
  return (
    <footer className="mt-12 border-t-4 border-[#8DBB55] bg-[#DCE8C3] text-[#24451F]">
      <div className="portal-container pt-12 pb-20 sm:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Column 1: About */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#24451F] mb-4">
              About
            </h2>
            <ul className="space-y-2.5 text-sm text-[#24451F]/90">
              <li>
                <Link to="/about" className="hover:text-[#4F7F2B] hover:underline transition-colors">
                  About PMFBY
                </Link>
              </li>
              <li>
                <Link to="/rwbcis" className="hover:text-[#4F7F2B] hover:underline transition-colors">
                  About RWBCIS
                </Link>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.rwbcisGuidelinesPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>RWBCIS Guidelines (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.operationalGuidelinesPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Operational Guidelines (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.insuranceCompanies}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Insurance Company Directory</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Official Graphical Dashboard</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Important Links */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#24451F] mb-4">
              Important Links
            </h2>
            <ul className="space-y-2.5 text-sm text-[#24451F]/90">
              <li>
                <a
                  href={OFFICIAL_LINKS.ministryAgri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Ministry of Agriculture</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.indiaGov}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Government of India</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.digitalIndia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Digital India</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.soilHealthCard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Soil Health Card</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.enam}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>e-NAM Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Help */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#24451F] mb-4">
              Help
            </h2>
            <ul className="space-y-2.5 text-sm text-[#24451F]/90">
              <li>
                <a
                  href={OFFICIAL_LINKS.faq}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>FAQs (Official)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link to="/tutorials" className="hover:text-[#4F7F2B] hover:underline transition-colors">
                  Tutorials & Learning Centre
                </Link>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.contact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Contact Us (Official)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.krph}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Grievance Redressal (KRPH)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={`tel:${OFFICIAL_LINKS.helplineNumber}`}
                  className="inline-flex items-center gap-2 rounded-md bg-[#F8E9E2] border border-[#DDA58E] px-3 py-1.5 font-semibold text-[#24451F] hover:bg-[#F5E9B5] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B87578]" aria-hidden="true" />
                  <span>Helpline: 14447</span>
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#3D5938] hover:text-[#4F7F2B] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp Support: +91 7065514447</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Policies */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#24451F] mb-4">
              Policies
            </h2>
            <ul className="space-y-2.5 text-sm text-[#24451F]/90">
              <li>
                <a
                  href={OFFICIAL_LINKS.privacyPolicy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Privacy Policy</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.websitePolicy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Website Policies & Terms</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.copyrightPolicy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Copyright Policy</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.accessibility}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Accessibility Statement</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_LINKS.sitemap}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#4F7F2B] hover:underline"
                >
                  <span>Official Sitemap</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Attribution notice */}
        <div className="mt-10 rounded-lg border border-[#A9B77B] bg-[#FFF8E5] px-4 py-3 text-xs leading-relaxed text-[#24451F] flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-[#4F7F2B] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>DHAAN</strong> is an independent agricultural analytics and crop-insurance
            assistance platform. Government crop insurance schemes referenced on this platform—such
            as <strong>Pradhan Mantri Fasal Bima Yojana (PMFBY)</strong> and{' '}
            <strong>Restructured Weather-Based Crop Insurance Scheme (RWBCIS)</strong>—are
            administered by the Ministry of Agriculture and Farmers Welfare, Government of India.
            Official scheme applications and live records run directly on{' '}
            <a
              href={OFFICIAL_LINKS.pmfbyHome}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-[#4F7F2B]"
            >
              https://pmfby.gov.in/
            </a>
            .
          </p>
        </div>

        {/* Branding and copyright row */}
        <div className="mt-8 pt-6 border-t border-[#A9B77B] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <GovLogoPlaceholder compact />
            <DhaanLogo compact />
            <div className="text-left">
              <p className="text-sm font-bold text-[#24451F] tracking-tight">
                DHAAN
              </p>
              <p className="text-xs text-[#3D5938]">
                Data-driven Holistic Agricultural Analytics Network
              </p>
              <p className="text-xs font-medium text-[#4F7F2B]">
                किसान का विश्वास, विज्ञान का साथ।
              </p>
            </div>
          </div>

          <div className="text-xs text-[#24451F] text-center sm:text-right">
            <p>© 2026 DHAAN. All rights reserved.</p>
            <p className="mt-0.5 text-[#3D5938]">
              Map data © OpenStreetMap contributors • Official PMFBY & RWBCIS resources linked directly.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
