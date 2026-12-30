import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sprout,
  Calculator,
  FileSearch,
  CloudRain,
  Headset,
  GraduationCap,
  Smartphone,
  MessageCircle,
  UserCheck,
  ClipboardCheck,
  ScanSearch,
  CloudSun,
  FileText,
  Download,
  ArrowRight,
  ExternalLink,
  PlayCircle,
  Building2,
  Landmark,
  BarChart3,
  BookOpen,
  CloudSun as CloudSunIcon,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import HeroCarousel from '../components/HeroCarousel';
import QrCodePlaceholder from '../components/QrCodePlaceholder';
import {
  DashboardStatCards,
  LiveDataUnavailablePanel,
} from '../components/DashboardWidgets';
import IndiaCoverageMap from '../components/IndiaCoverageMap';
import {
  QUICK_SERVICES,
  DIGITAL_APPLICATIONS,
  IMPORTANT_RESOURCES,
} from '../data/services';
import { OFFICIAL_DOCUMENTS } from '../data/announcements';
import { OFFICIAL_LINKS } from '../data/officialLinks';
import { VERIFIED_ANNUAL_ENROLMENT } from '../data/dashboardData';

const SERVICE_ICONS = {
  Sprout,
  Calculator,
  FileSearch,
  CloudRain,
  Headset,
  GraduationCap,
};

const APP_ICONS = {
  Smartphone,
  MessageCircle,
  UserCheck,
  ClipboardCheck,
  ScanSearch,
  CloudSun,
};

const RESOURCE_ICONS = {
  PlayCircle,
  FileText,
  Building2,
  Landmark,
  BarChart3,
  BookOpen,
};

export default function HomePage() {
  const { t, language } = usePortal();
  const [selectedState, setSelectedState] = useState('All States');
  const [statusFilter, setStatusFilter] = useState('All');

  return (
    <div>
      {/* 1. Hero Carousel */}
      <HeroCarousel />

      {/* 1B. Two Major Crop Insurance Schemes — Equal Prominence Comparison */}
      <section id="schemes" className="py-12 sm:py-14 bg-[#FFF8E5] border-b border-[#C8D3A8]">
        <div className="portal-container">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
              {language === 'hi' ? 'प्रमुख फसल बीमा योजनाएं' : 'National Crop Insurance Schemes'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#24451F]">
              {language === 'hi'
                ? 'पीएमएफबीवाई और आरडब्ल्यूबीसीआईएस की तुलना करें'
                : 'Two Integrated Crop Insurance Schemes'}
            </h2>
            <p className="mt-2 text-sm text-[#4D6648]">
              Explore both Government of India crop insurance schemes—yield-based protection under
              PMFBY and weather-index protection under RWBCIS—in one unified platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* PMFBY Card — Light Sage Tint (#E9EFDA), Deep Forest headings, Botanical Green accents */}
            <article className="flex flex-col justify-between rounded-xl border border-[#A9B77B] bg-[#E9EFDA] p-6 sm:p-7 hover:border-[#4F7F2B] hover:shadow-md transition-all">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-[#4F7F2B] shadow-xs">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <span className="rounded-full bg-white border border-[#4F7F2B]/30 px-3 py-1 text-[11px] font-bold text-[#24451F]">
                    Yield-Based Insurance
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#24451F]">
                  Pradhan Mantri Fasal Bima Yojana (PMFBY)
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#24451F]">
                  {[
                    'Yield-based crop insurance covering pre-sowing to post-harvest stages.',
                    'Compensation determined through applicable yield assessment (CCE / YES-Tech) and scheme provisions.',
                    'Covers notified crops and areas (Village / Panchayat Insurance Unit).',
                    'Uniform farmer premium caps: max 2% Kharif, 1.5% Rabi, 5% Commercial/Horticultural.',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#4F7F2B] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-[#A9B77B] flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#4F7F2B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3E6621] transition-colors"
                >
                  <span>Know More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={OFFICIAL_LINKS.operationalGuidelinesPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#24451F] hover:text-[#4F7F2B] hover:underline"
                >
                  <span>PMFBY Guidelines</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>

            {/* RWBCIS Card — Pale Butter Yellow (#F5E9B5), Deep Forest headings, Fresh Leaf Green accents */}
            <article className="flex flex-col justify-between rounded-xl border border-[#A9B77B] bg-[#F5E9B5] p-6 sm:p-7 hover:border-[#8DBB55] hover:shadow-md transition-all">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-[#4F7F2B] shadow-xs">
                    <CloudSunIcon className="w-6 h-6" />
                  </div>
                  <span className="rounded-full bg-[#8DBB55] px-3 py-1 text-[11px] font-bold text-[#24451F]">
                    Weather-Index Insurance
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#24451F]">
                  Restructured Weather-Based Crop Insurance Scheme (RWBCIS)
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#24451F]">
                  {[
                    'Weather-index-based crop insurance using AWS/ARG data as yield proxy.',
                    'Compensation based on predefined weather parameters and thresholds in notified Term Sheets.',
                    'Covers rainfall, temperature, humidity and wind speed depending on notified crop and RUA.',
                    'Does not rely on waiting for conventional crop-yield assessment to determine a weather-index claim.',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#4F7F2B] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-[#A9B77B] flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/rwbcis"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#8DBB55] px-4 py-2.5 text-sm font-bold text-[#24451F] hover:bg-[#7AA845] transition-colors"
                >
                  <span>Know More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={OFFICIAL_LINKS.rwbcisGuidelinesPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#24451F] hover:text-[#4F7F2B] hover:underline"
                >
                  <span>RWBCIS Guidelines (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 2. Quick Access Services */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#C8D3A8]">
        <div className="portal-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
                {language === 'hi' ? 'त्वरित पहुंच सेवाएं' : 'Quick Access Services'}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#24451F]">
                {language === 'hi'
                  ? 'किसान सेवाएं – आपकी हर जरूरत एक स्थान पर'
                  : 'Farmer Services – Everything You Need in One Place'}
              </h2>
            </div>
            <Link
              to="/farmer-corner"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F7F2B] hover:text-[#24451F] hover:underline shrink-0"
            >
              <span>All Farmer Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {QUICK_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.icon] || Sprout;
              return (
                <article
                  key={service.id}
                  className="group relative flex flex-col justify-between rounded-xl border border-[#C8D3A8] bg-[#FFF8E5] p-6 hover:bg-white hover:border-[#4F7F2B] hover:shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F5E9B5] text-[#4F7F2B] group-hover:bg-[#4F7F2B] group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" strokeWidth={1.9} aria-hidden="true" />
                      </div>
                      <span className="rounded-full border border-[#C8D3A8] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#24451F]">
                        {t(service.badge)}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#24451F] group-hover:text-[#4F7F2B] transition-colors">
                      {t(service.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4D6648]">
                      {t(service.description)}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#C8D3A8]/80 flex items-center justify-between gap-2">
                    <Link
                      to={service.to}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F7F2B] group-hover:text-[#24451F]"
                    >
                      <span>{t(service.cta)}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={service.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#4D6648] hover:text-[#4F7F2B] hover:underline"
                    >
                      <span>{service.officialLabel}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Digital Applications / Real Scannable QR Codes */}
      <section id="digital-apps" className="py-12 sm:py-16 bg-[#F5E9B5] border-b border-[#C8D3A8] agri-grid-pattern">
        <div className="portal-container">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
              {language === 'hi' ? 'डिजिटल पारिस्थितिकी तंत्र' : 'Quick Scan & Companion Apps'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#24451F]">
              {language === 'hi'
                ? 'पीएमएफबीवाई डिजिटल एप्लिकेशन देखें'
                : 'Explore PMFBY Digital Applications'}
            </h2>
            <p className="mt-2 text-sm text-[#4D6648]">
              Scan any QR code below with your phone camera or click the button to open the verified
              official Google Play Store listing, WhatsApp channel, or web portal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIGITAL_APPLICATIONS.map((app) => {
              const Icon = APP_ICONS[app.icon] || Smartphone;
              return (
                <article
                  key={app.id}
                  className="flex flex-col justify-between rounded-xl border border-[#C8D3A8] bg-white p-5 shadow-xs hover:shadow-md hover:border-[#4F7F2B] transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5E9B5] text-[#4F7F2B]">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-[#24451F]">{app.name}</h3>
                      <p className="text-xs font-semibold text-[#4F7F2B]">{t(app.subtitle)}</p>
                      <p className="mt-2 text-xs leading-relaxed text-[#4D6648]">
                        {t(app.description)}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <QrCodePlaceholder url={app.url} label={app.name} />
                    </div>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#F5E9B5] flex items-center justify-between gap-3">
                    <span className="text-[11px] font-medium text-[#4D6648] truncate">
                      {app.platform}
                    </span>
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F7F2B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3E6621] transition-colors shrink-0"
                    >
                      <span>{app.actionLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Official Guidelines, Manuals & Reports */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#C8D3A8]">
        <div className="portal-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
                {language === 'hi' ? 'दस्तावेज़ एवं दिशानिर्देश' : 'Verified Official Publications'}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#24451F]">
                {language === 'hi' ? 'नवीनतम दिशानिर्देश एवं रिपोर्ट्स' : "What's New & Key Documents"}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={OFFICIAL_LINKS.circulars}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] px-3.5 py-2 text-xs font-semibold text-[#24451F] hover:bg-[#F5E9B5]"
              >
                <span>Live Circulars</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <Link
                to="/documents"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#4F7F2B] px-4 py-2 text-sm font-semibold text-[#4F7F2B] hover:bg-[#F5E9B5] transition-colors shrink-0"
              >
                <span>View All Documents</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {OFFICIAL_DOCUMENTS.slice(0, 6).map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between rounded-xl border border-[#C8D3A8] bg-[#FFF8E5] p-5 hover:bg-white hover:border-[#4F7F2B] hover:shadow-sm transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded bg-[#F5E9B5] border border-[#C8D3A8] px-2 py-0.5 text-[11px] font-semibold text-[#24451F]">
                      {doc.category}
                    </span>
                    <span className="text-[11px] font-medium text-[#4D6648]">
                      {doc.source}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start gap-2.5">
                    <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded bg-[#F5E9B5] border border-[#8DBB55] text-[#7D4447] shrink-0">
                      <FileText className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-bold leading-snug text-[#24451F]">{doc.title}</h3>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#4D6648] line-clamp-2">
                    {doc.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#C8D3A8]/80 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#4D6648]">
                    Official {doc.fileType}
                  </span>
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded bg-[#4F7F2B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3E6621] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Official {doc.fileType}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Important Resources */}
      <section className="py-12 bg-[#FFF8E5] border-b border-[#C8D3A8]">
        <div className="portal-container">
          <div className="mb-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
              {language === 'hi' ? 'संदर्भ एवं निर्देशिकाएं' : 'Reference Hub'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#24451F]">
              {language === 'hi' ? 'महत्वपूर्ण संसाधन' : 'Important Resources'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {IMPORTANT_RESOURCES.map((res) => {
              const Icon = RESOURCE_ICONS[res.icon] || FileText;
              const content = (
                <>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5E9B5] text-[#4F7F2B] group-hover:bg-[#4F7F2B] group-hover:text-white transition-colors shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-[#24451F] group-hover:text-[#4F7F2B]">
                      {t(res.title)}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#4D6648] line-clamp-1">
                      {t(res.description)}
                    </p>
                  </div>
                  {res.external ? (
                    <ExternalLink className="w-4 h-4 text-[#4D6648] group-hover:text-[#4F7F2B] shrink-0" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="w-4 h-4 text-[#4D6648] group-hover:text-[#4F7F2B] shrink-0" aria-hidden="true" />
                  )}
                </>
              );

              return res.external ? (
                <a
                  key={res.id}
                  href={res.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-[#C8D3A8] bg-white p-4 hover:border-[#4F7F2B] hover:shadow-sm transition-all"
                >
                  {content}
                </a>
              ) : (
                <Link
                  key={res.id}
                  to={res.to}
                  className="group flex items-center gap-4 rounded-xl border border-[#C8D3A8] bg-white p-4 hover:border-[#4F7F2B] hover:shadow-sm transition-all"
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Agricultural Insurance Dashboard & Real Interactive India Map */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="portal-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
                Verified National Figures • Official Source: PIB
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#24451F]">
                Agricultural Insurance Dashboard
              </h2>
              <p className="mt-1 text-sm text-[#4D6648]">
                Cumulative national highlights published by the Press Information Bureau (PIB) and
                Ministry of Agriculture & Farmers Welfare.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={OFFICIAL_LINKS.dashboard}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#4F7F2B] px-4 py-2.5 text-sm font-semibold text-[#4F7F2B] hover:bg-[#F5E9B5] shrink-0"
              >
                <span>Live Official Dashboard</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg bg-[#4F7F2B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3E6621] transition-colors shrink-0"
              >
                <span>Full Dashboard & Reports</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Verified PIB KPI Cards */}
          <DashboardStatCards />

          {/* Verified Annual Enrolment Highlight */}
          <div className="mt-5 rounded-xl border border-[#C8D3A8] bg-[#F5E9B5] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-sm text-[#24451F]">
              <strong>FY {VERIFIED_ANNUAL_ENROLMENT.period} Enrolment Highlight:</strong>{' '}
              {VERIFIED_ANNUAL_ENROLMENT.farmersEnrolled} farmers enrolled (
              {VERIFIED_ANNUAL_ENROLMENT.growthPercent} vs {VERIFIED_ANNUAL_ENROLMENT.previousFarmers}{' '}
              in {VERIFIED_ANNUAL_ENROLMENT.previousPeriod}) covering approximately{' '}
              {VERIFIED_ANNUAL_ENROLMENT.approxAreaInsured}.
            </div>
            <span className="text-xs font-semibold text-[#4F7F2B] shrink-0">
              {VERIFIED_ANNUAL_ENROLMENT.source}
            </span>
          </div>

          {/* Real Interactive Leaflet + OpenStreetMap India Map */}
          <div className="mt-6 rounded-xl border border-[#C8D3A8] bg-white p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-lg font-bold text-[#24451F]">
                  Interactive Map of India – PMFBY State Participation
                </h3>
                <p className="text-xs text-[#4D6648]">
                  Real geographical boundaries (OpenStreetMap & Leaflet). Click any state to inspect
                  participation status and open official state-wise reports.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter states by status">
                {['All', 'Participating', 'Rejoined', 'Non-Participating'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                      statusFilter === st
                        ? 'border-[#4F7F2B] bg-[#8DBB55] text-[#24451F] font-bold'
                        : 'border-[#C8D3A8] bg-[#FFF8E5] text-[#24451F] hover:bg-[#F5E9B5]'
                    }`}
                  >
                    {st === 'Non-Participating' ? 'Not Participating' : st}
                  </button>
                ))}
              </div>
            </div>
            <IndiaCoverageMap
              selectedState={selectedState}
              statusFilter={statusFilter}
              onSelectState={setSelectedState}
            />
          </div>

          {/* Honest Live-API Notice for Granular Charts */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <LiveDataUnavailablePanel
              title="District & Crop-wise Live Coverage Charts"
              description="Granular state, district, crop, and Kharif vs Rabi breakdowns are not exposed through an open public API. Access real-time interactive charts on the official PMFBY Graphical Dashboard."
              linkUrl={OFFICIAL_LINKS.dashboard}
              linkLabel="Open Official Graphical Dashboard"
            />
            <LiveDataUnavailablePanel
              title="Official Downloadable Enrolment & Claims Reports"
              description="Download the latest compiled enrolment and parliamentary report archives directly from the official National Crop Insurance Portal."
              linkUrl={OFFICIAL_LINKS.stateWiseReport}
              linkLabel="Open Official State-wise Report"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
