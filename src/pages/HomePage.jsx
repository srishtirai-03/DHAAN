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
import {
  GlideTabs,
  LiquidHeartButton,
  MagneticButton,
  VelocityTiltCard,
} from '../components/MotionPrimitives';
import {
  FarmerPictogram,
  VisualGuideStrip,
  VoiceSpeakButton,
} from '../components/VisualAssist';
import heroDigitalAgri from '../assets/hero-digital-agri.jpg';

const SERVICE_PICTOGRAMS = {
  'farmer-corner': 'seed',
  'premium-calculator': 'coins',
  'application-status': 'search',
  'crop-loss': 'raincrop',
  'krishi-rakshak': 'phone',
  lms: 'video',
};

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
  const { t, language, isFavorite, toggleFavorite } = usePortal();
  const [selectedState, setSelectedState] = useState('All States');
  const [statusFilter, setStatusFilter] = useState('All');

  return (
    <div className="bg-[#FFFFFF] text-[#204B37]">
      {/* 1. Asymmetric Editorial Hero Carousel */}
      <HeroCarousel />

      {/* 2. About DHAAN — Editorial Split Section */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#C9D8C7]">
        <div className="portal-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
                {language === 'hi' ? 'धान के बारे में' : 'About DHAAN'}
              </p>
              <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[#204B37]">
                {language === 'hi' ? (
                  <>
                    कृषि सुरक्षा के लिए{' '}
                    <span className="italic text-[#204B37]">पारदर्शी</span> डिजिटल
                    पारिस्थितिकी तंत्र
                  </>
                ) : (
                  <>
                    A <span className="italic text-[#204B37]">Transparent</span> Digital
                    Ecosystem for Indian Agriculture
                  </>
                )}
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#204B37]/75 max-w-xl">
                {language === 'hi'
                  ? 'धान (डेटा-ड्रिवेन होलिस्टिक एग्रीकल्चरल एनालिटिक्स नेटवर्क) भारत के किसानों को पीएमएफबीवाई और आरडब्ल्यूबीसीआईएस फसल बीमा योजनाओं, प्रीमियम कैलकुलेटर, नुकसान रिपोर्टिंग और सत्यापित आधिकारिक डेटा से एक ही शांत, सुलभ मंच पर जोड़ता है।'
                  : 'DHAAN — the Data-driven Holistic Agricultural Analytics Network — brings yield-based (PMFBY) and weather-index (RWBCIS) crop insurance, premium estimation, 72-hour crop loss guidance, and verified public reporting into one calm, accessible editorial platform.'}
              </p>

              <div className="mt-8 pt-6 border-t border-[#C9D8C7] flex flex-wrap items-center gap-4">
                <MagneticButton
                  as={Link}
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#183829] transition-colors"
                >
                  <span>{language === 'hi' ? 'योजना के बारे में जानें' : 'Read Our Mission'}</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </MagneticButton>
                <VoiceSpeakButton
                  textEn="DHAAN connects farmers, technology and agricultural intelligence across India through PMFBY yield-based insurance and RWBCIS weather-index insurance."
                  textHi="धान पोर्टल किसानों, तकनीक और कृषि जानकारी को पीएमएफबीवाई और आरडब्ल्यूबीसीआईएस योजनाओं के माध्यम से एक साथ जोड़ता है।"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-2.5">
                <div className="overflow-hidden rounded-sm aspect-[4/3]">
                  <img
                    src={heroDigitalAgri}
                    alt="Digital agricultural analytics supporting Indian farmers"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between px-1 text-[11px] uppercase tracking-[0.12em] text-[#5A6B5E]">
                  <span>PMFBY &amp; RWBCIS Unified Portal</span>
                  <span className="text-[#204B37]">MoA&amp;FW • GoI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Horizontal Statistics Strip */}
      <section className="py-12 sm:py-16 bg-[#FFFFFF] border-b border-[#C9D8C7]">
        <div className="portal-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
                {language === 'hi' ? 'सत्यापित राष्ट्रीय आंकड़े' : 'Verified National Reach • PIB'}
              </p>
              <h2 className="mt-1 font-serif-editorial text-3xl sm:text-4xl font-normal text-[#204B37]">
                {language === 'hi' ? 'एक नज़र में फसल बीमा' : 'Crop Insurance at a Glance'}
              </h2>
            </div>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#204B37] hover:text-[#204B37] border-b border-[#204B37]/40 pb-0.5 shrink-0"
            >
              <span>{language === 'hi' ? 'पूरा डैशबोर्ड देखें' : 'View Full Dashboard'}</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </Link>
          </div>

          <DashboardStatCards />

          <div className="mt-8 border-t border-b border-[#204B37]/15 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5">
              <span className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#204B37] tabular-nums shrink-0">
                {VERIFIED_ANNUAL_ENROLMENT.farmersEnrolled}
              </span>
              <p className="text-sm text-[#204B37]/80">
                <strong className="font-medium text-[#204B37]">
                  FY {VERIFIED_ANNUAL_ENROLMENT.period} Enrolment Highlight:
                </strong>{' '}
                {VERIFIED_ANNUAL_ENROLMENT.growthPercent} vs{' '}
                {VERIFIED_ANNUAL_ENROLMENT.previousFarmers} in{' '}
                {VERIFIED_ANNUAL_ENROLMENT.previousPeriod}, covering approximately{' '}
                {VERIFIED_ANNUAL_ENROLMENT.approxAreaInsured}.
              </p>
            </div>
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#5A6B5E] shrink-0">
              {VERIFIED_ANNUAL_ENROLMENT.source}
            </span>
          </div>
        </div>
      </section>

      {/* 4. Two Major Crop Insurance Schemes — Editorial Split */}
      <section id="schemes" className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#C9D8C7]">
        <div className="portal-container">
          <div className="max-w-2xl mb-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
              {language === 'hi' ? 'प्रमुख फसल बीमा योजनाएं' : 'National Crop Insurance Schemes'}
            </p>
            <h2 className="mt-2 font-serif-editorial text-3xl sm:text-5xl font-normal leading-[1.08] text-[#204B37]">
              {language === 'hi'
                ? 'पीएमएफबीवाई और आरडब्ल्यूबीसीआईएस की तुलना करें'
                : 'Two Integrated Schemes'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#204B37]/70">
              Explore both Government of India crop insurance schemes — yield-based protection under
              PMFBY and weather-index protection under RWBCIS — in one unified platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* PMFBY Block */}
            <VelocityTiltCard
              as="article"
              maxTilt={2.5}
              className="flex flex-col justify-between rounded-sm border-t-2 border-t-[#204B37] border border-[#C9D8C7] bg-[#FFFFFF]/50 p-7 sm:p-8 hover:border-[#204B37] transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <FarmerPictogram kind="shield" size="md" />
                  <div className="flex items-center gap-2">
                    <span className="rounded-sm bg-[#FFFFFF] border border-[#C9D8C7] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#204B37]">
                      Yield-Based
                    </span>
                    <LiquidHeartButton
                      active={isFavorite('scheme-pmfby')}
                      onToggle={() => toggleFavorite('scheme-pmfby')}
                      label="PMFBY Scheme"
                    />
                  </div>
                </div>
                <h3 className="mt-6 font-serif-editorial text-2xl sm:text-3xl font-normal leading-snug text-[#204B37]">
                  Pradhan Mantri Fasal Bima Yojana (PMFBY)
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-[#204B37]/80">
                  {[
                    'Yield-based crop insurance covering pre-sowing to post-harvest stages.',
                    'Compensation determined through applicable yield assessment (CCE / YES-Tech) and scheme provisions.',
                    'Covers notified crops and areas (Village / Panchayat Insurance Unit).',
                    'Uniform farmer premium caps: max 2% Kharif, 1.5% Rabi, 5% Commercial/Horticultural.',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#204B37] stroke-[1.5] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 pt-5 border-t border-[#C9D8C7] flex flex-wrap items-center justify-between gap-3">
                <MagneticButton
                  as={Link}
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#183829] transition-colors"
                >
                  <span>Know More</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </MagneticButton>
                <a
                  href={OFFICIAL_LINKS.operationalGuidelinesPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#204B37]/75 hover:text-[#204B37] border-b border-transparent hover:border-[#204B37]"
                >
                  <span>PMFBY Guidelines</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[1.5]" />
                </a>
              </div>
            </VelocityTiltCard>

            {/* RWBCIS Block */}
            <VelocityTiltCard
              as="article"
              maxTilt={2.5}
              className="flex flex-col justify-between rounded-sm border-t-2 border-t-[#6F9272] border border-[#C9D8C7] bg-[#FFFFFF]/50 p-7 sm:p-8 hover:border-[#6F9272] transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <FarmerPictogram kind="weather" size="md" />
                  <div className="flex items-center gap-2">
                    <span className="rounded-sm bg-[#FFFFFF] border border-[#C9D8C7] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#6F9272]">
                      Weather-Index
                    </span>
                    <LiquidHeartButton
                      active={isFavorite('scheme-rwbcis')}
                      onToggle={() => toggleFavorite('scheme-rwbcis')}
                      label="RWBCIS Scheme"
                    />
                  </div>
                </div>
                <h3 className="mt-6 font-serif-editorial text-2xl sm:text-3xl font-normal leading-snug text-[#204B37]">
                  Restructured Weather-Based Crop Insurance Scheme (RWBCIS)
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-[#204B37]/80">
                  {[
                    'Weather-index-based crop insurance using AWS/ARG data as yield proxy.',
                    'Compensation based on predefined weather parameters and thresholds in notified Term Sheets.',
                    'Covers rainfall, temperature, humidity and wind speed depending on notified crop and RUA.',
                    'Does not rely on waiting for conventional crop-yield assessment to determine a weather-index claim.',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#6F9272] stroke-[1.5] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8 pt-5 border-t border-[#C9D8C7] flex flex-wrap items-center justify-between gap-3">
                <MagneticButton
                  as={Link}
                  to="/rwbcis"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#183829] transition-colors"
                >
                  <span>Know More</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </MagneticButton>
                <a
                  href={OFFICIAL_LINKS.rwbcisGuidelinesPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#204B37]/75 hover:text-[#204B37] border-b border-transparent hover:border-[#204B37]"
                >
                  <span>RWBCIS Guidelines (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5 stroke-[1.5]" />
                </a>
              </div>
            </VelocityTiltCard>
          </div>
        </div>
      </section>

      {/* 5. Visual 4-Step Guide */}
      <section className="py-12 sm:py-16 bg-[#FFFFFF] border-b border-[#C9D8C7]">
        <div className="portal-container space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
                {language === 'hi' ? 'सरल चित्र मार्गदर्शिका' : 'Simple Visual Guide'}
              </p>
              <h2 className="mt-1 font-serif-editorial text-3xl sm:text-4xl font-normal text-[#204B37]">
                {language === 'hi'
                  ? 'किसानों के लिए 4 आसान चरण'
                  : '4 Easy Picture Steps for Farmers'}
              </h2>
            </div>
            <VoiceSpeakButton
              label={
                language === 'hi'
                  ? 'हिंदी या अंग्रेज़ी में सुनने के लिए दबाएं'
                  : 'Tap to listen in Hindi or English'
              }
              textEn="Welcome to DHAAN Crop Insurance Portal. Follow 4 simple steps: Step 1, Pick Scheme, choose PMFBY or RWBCIS. Step 2, Check Cost, pay only 2 percent for Kharif and 1.5 percent for Rabi. Step 3, Enroll Farm via official portal, bank, or CSC. Step 4, Report Crop Loss within 72 hours on the app or call 14447."
              textHi="धान फसल बीमा पोर्टल में आपका स्वागत है। 4 आसान चरण अपनाएं: पहला, योजना चुनें — पीएमएफबीवाई या आरडब्ल्यूबीसीआईएस। दूसरा, प्रीमियम देखें — खरीफ में 2 प्रतिशत और रबी में 1.5 प्रतिशत। तीसरा, खेत का बीमा कराएं — पोर्टल, बैंक या सीएससी केंद्र से। चौथा, नुकसान होने पर 72 घंटे में ऐप या 14447 हेल्पलाइन पर सूचना दें।"
            />
          </div>
          <VisualGuideStrip
            title={
              language === 'hi'
                ? 'फसल बीमा के 4 सरल कदम'
                : 'How Crop Insurance Works in 4 Steps'
            }
            speakTextEn="Step 1: Pick Scheme. Step 2: Check Cost. Step 3: Enroll Farm. Step 4: Report Loss within 72 hours."
            speakTextHi="चरण 1: योजना चुनें। चरण 2: प्रीमियम देखें। चरण 3: खेत का बीमा करें। चरण 4: 72 घंटे में नुकसान बताएं।"
            steps={[
              {
                id: 'step-scheme',
                step: 1,
                kind: 'shield',
                label: language === 'hi' ? '1. योजना चुनें' : '1. Pick Scheme',
                sublabel: language === 'hi' ? 'PMFBY या RWBCIS' : 'PMFBY or RWBCIS',
              },
              {
                id: 'step-cost',
                step: 2,
                kind: 'coins',
                label: language === 'hi' ? '2. प्रीमियम देखें' : '2. Check Cost',
                sublabel: language === 'hi' ? 'खरीफ 2% • रबी 1.5%' : 'Kharif 2% • Rabi 1.5%',
              },
              {
                id: 'step-enroll',
                step: 3,
                kind: 'seed',
                label: language === 'hi' ? '3. खेत का बीमा करें' : '3. Enroll Farm',
                sublabel: language === 'hi' ? 'पोर्टल, बैंक या CSC' : 'Portal, Bank or CSC',
              },
              {
                id: 'step-loss',
                step: 4,
                kind: 'raincrop',
                label: language === 'hi' ? '4. 72 घंटे में रिपोर्ट' : '4. Report Loss 72h',
                sublabel: language === 'hi' ? 'ऐप या कॉल 14447' : 'App or Call 14447',
              },
            ]}
          />
        </div>
      </section>

      {/* 6. Farmer Services — Minimalist Editorial Grid */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#C9D8C7]">
        <div className="portal-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
                {language === 'hi' ? 'त्वरित पहुंच सेवाएं' : 'Quick Access Services'}
              </p>
              <h2 className="mt-1 font-serif-editorial text-3xl sm:text-5xl font-normal text-[#204B37]">
                {language === 'hi'
                  ? 'किसान सेवाएं'
                  : 'Farmer Services'}
              </h2>
            </div>
            <Link
              to="/farmer-corner"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#204B37] hover:text-[#204B37] border-b border-[#204B37]/40 pb-0.5 shrink-0"
            >
              <span>All Farmer Services</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#C9D8C7]">
            {QUICK_SERVICES.map((service) => {
              const pictogramKind = SERVICE_PICTOGRAMS[service.id] || 'seed';
              return (
                <VelocityTiltCard
                  key={service.id}
                  as="article"
                  maxTilt={2.5}
                  className="group relative flex flex-col justify-between border-r border-b border-[#C9D8C7] bg-[#FFFFFF] p-7 hover:bg-[#FFFFFF]/40 transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <FarmerPictogram kind={pictogramKind} size="md" />
                      <div className="flex flex-col items-end gap-2">
                        <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6F9272]">
                          {t(service.badge)}
                        </span>
                        <VoiceSpeakButton
                          textEn={`${service.title.en}. ${service.description.en}`}
                          textHi={`${service.title.hi}। ${service.description.hi}`}
                        />
                      </div>
                    </div>
                    <h3 className="mt-5 font-serif-editorial text-2xl font-normal text-[#204B37] group-hover:text-[#204B37] transition-colors">
                      {t(service.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#204B37]/70">
                      {t(service.description)}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C9D8C7]/70 flex items-center justify-between gap-2">
                    <Link
                      to={service.to}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#204B37] group-hover:text-[#204B37]"
                    >
                      <span>{t(service.cta)}</span>
                      <ArrowRight
                        className="w-4 h-4 stroke-[1.5] transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                    <a
                      href={service.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#5A6B5E] hover:text-[#204B37]"
                    >
                      <span>{service.officialLabel}</span>
                      <ExternalLink className="w-3 h-3 stroke-[1.5]" aria-hidden="true" />
                    </a>
                  </div>
                </VelocityTiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Digital Applications — 3-Column Editorial Grid with QR Codes */}
      <section id="digital-apps" className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#C9D8C7]">
        <div className="portal-container">
          <div className="max-w-2xl mb-10">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
              {language === 'hi' ? 'डिजिटल पारिस्थितिकी तंत्र' : 'Quick Scan & Companion Apps'}
            </p>
            <h2 className="mt-2 font-serif-editorial text-3xl sm:text-5xl font-normal text-[#204B37]">
              {language === 'hi'
                ? 'पीएमएफबीवाई डिजिटल एप्लिकेशन'
                : 'Digital Applications'}
            </h2>
            <p className="mt-3 text-sm text-[#204B37]/70">
              Scan any QR code below with your phone camera or click the button to open the verified
              official Google Play Store listing, WhatsApp channel, or web portal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIGITAL_APPLICATIONS.map((app) => {
              const Icon = APP_ICONS[app.icon] || Smartphone;
              return (
                <article
                  key={app.id}
                  className="flex flex-col justify-between rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-6 hover:border-[#204B37] transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] text-[#204B37]">
                        <Icon className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-serif-editorial text-2xl font-normal text-[#204B37]">
                        {app.name}
                      </h3>
                      <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#6F9272]">
                        {t(app.subtitle)}
                      </p>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#204B37]/70">
                        {t(app.description)}
                      </p>
                    </div>
                    <div className="shrink-0">
                      <QrCodePlaceholder url={app.url} label={app.name} />
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#C9D8C7]/70 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-[#5A6B5E] truncate">
                      {app.platform}
                    </span>
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm bg-[#204B37] px-3.5 py-2 text-xs font-medium text-[#FFFFFF] hover:bg-[#183829] transition-colors shrink-0"
                    >
                      <span>{app.actionLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. What's New & Key Documents — Publication-Style Ruled List */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF] border-b border-[#C9D8C7]">
        <div className="portal-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
                {language === 'hi' ? 'दस्तावेज़ एवं दिशानिर्देश' : 'Verified Official Publications'}
              </p>
              <h2 className="mt-1 font-serif-editorial text-3xl sm:text-5xl font-normal text-[#204B37]">
                {language === 'hi' ? 'नवीनतम दिशानिर्देश एवं रिपोर्ट्स' : "What's New & Key Documents"}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.circulars}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF]/50 px-4 py-2 text-xs font-medium text-[#204B37] hover:border-[#204B37]"
              >
                <span>Live Circulars</span>
                <ExternalLink className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
              </a>
              <Link
                to="/documents"
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#204B37] px-4 py-2 text-sm font-medium text-[#204B37] hover:bg-[#FFFFFF] transition-colors shrink-0"
              >
                <span>View All Documents</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border-t border-[#C9D8C7] divide-y divide-[#C9D8C7]">
            {OFFICIAL_DOCUMENTS.slice(0, 6).map((doc) => (
              <article
                key={doc.id}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#FFFFFF]/30 transition-colors px-2 -mx-2"
              >
                <div className="md:col-span-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-[#F3E7EA] border border-[#792E46]/30 text-[#5E2135] shrink-0">
                    <FileText className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="inline-block text-[10px] font-medium uppercase tracking-[0.12em] text-[#204B37]">
                      {doc.category}
                    </span>
                    <p className="text-[11px] text-[#5A6B5E] truncate">{doc.source}</p>
                  </div>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-serif-editorial text-xl font-normal leading-snug text-[#204B37]">
                    {doc.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#204B37]/70 line-clamp-1">
                    {doc.summary}
                  </p>
                </div>

                <div className="md:col-span-3 flex items-center md:justify-end gap-2.5">
                  <LiquidHeartButton
                    active={isFavorite(`doc-${doc.id}`)}
                    onToggle={() => toggleFavorite(`doc-${doc.id}`)}
                    label={doc.title}
                  />
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-[#204B37] px-3.5 py-1.5 text-xs font-medium text-[#204B37] hover:bg-[#204B37] hover:text-[#FFFFFF] transition-colors shrink-0"
                  >
                    <Download className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                    <span>Open {doc.fileType}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Important Resources — Hairline-Divided Index */}
      <section className="py-14 sm:py-16 bg-[#FFFFFF] border-b border-[#C9D8C7]">
        <div className="portal-container">
          <div className="mb-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
              {language === 'hi' ? 'संदर्भ एवं निर्देशिकाएं' : 'Reference Hub'}
            </p>
            <h2 className="mt-1 font-serif-editorial text-3xl sm:text-4xl font-normal text-[#204B37]">
              {language === 'hi' ? 'महत्वपूर्ण संसाधन' : 'Important Resources'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#C9D8C7]">
            {IMPORTANT_RESOURCES.map((res) => {
              const Icon = RESOURCE_ICONS[res.icon] || FileText;
              const content = (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] text-[#204B37] group-hover:bg-[#204B37] group-hover:text-[#FFFFFF] transition-colors shrink-0">
                    <Icon className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-medium text-[#204B37] group-hover:text-[#204B37]">
                      {t(res.title)}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5A6B5E] line-clamp-1">
                      {t(res.description)}
                    </p>
                  </div>
                  {res.external ? (
                    <ExternalLink
                      className="w-4 h-4 stroke-[1.5] text-[#5A6B5E] group-hover:text-[#204B37] shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowRight
                      className="w-4 h-4 stroke-[1.5] text-[#5A6B5E] group-hover:text-[#204B37] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </>
              );

              return res.external ? (
                <a
                  key={res.id}
                  href={res.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 border-r border-b border-[#C9D8C7] bg-[#FFFFFF]/70 p-5 hover:bg-[#FFFFFF] transition-colors"
                >
                  {content}
                </a>
              ) : (
                <Link
                  key={res.id}
                  to={res.to}
                  className="group flex items-center gap-4 border-r border-b border-[#C9D8C7] bg-[#FFFFFF]/70 p-5 hover:bg-[#FFFFFF] transition-colors"
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Dashboard & Interactive India Map Preview */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF]">
        <div className="portal-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
                Interactive Coverage Map • OpenStreetMap &amp; Leaflet
              </p>
              <h2 className="mt-1 font-serif-editorial text-3xl sm:text-5xl font-normal text-[#204B37]">
                State Participation Overview
              </h2>
              <p className="mt-2 text-sm text-[#204B37]/70">
                Click any state to inspect participation status and open official state-wise
                enrolment and claims reports.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.dashboard}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#204B37] px-4 py-2.5 text-sm font-medium text-[#204B37] hover:bg-[#FFFFFF] shrink-0"
              >
                <span>Live Official Dashboard</span>
                <ExternalLink className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </a>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-medium text-[#FFFFFF] hover:bg-[#183829] transition-colors shrink-0"
              >
                <span>Full Dashboard &amp; Reports</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF]/30 p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="font-serif-editorial text-2xl font-normal text-[#204B37]">
                  Interactive Map of India – PMFBY State Participation
                </h3>
                <p className="text-xs text-[#5A6B5E]">
                  Real geographical boundaries (OpenStreetMap &amp; Leaflet).
                </p>
              </div>
              <GlideTabs
                ariaLabel="Filter states by status"
                variant="pills"
                value={statusFilter}
                onChange={setStatusFilter}
                items={['All', 'Participating', 'Rejoined', 'Non-Participating'].map((st) => ({
                  id: st,
                  label: st === 'Non-Participating' ? 'Not Participating' : st,
                }))}
              />
            </div>
            <IndiaCoverageMap
              selectedState={selectedState}
              statusFilter={statusFilter}
              onSelectState={setSelectedState}
            />
          </div>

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
