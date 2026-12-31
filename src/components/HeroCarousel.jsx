import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
  Phone,
  CloudRain,
  Sprout,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { MagneticButton } from './MotionPrimitives';
import { VoiceSpeakButton } from './VisualAssist';
import heroPaddy from '../assets/hero-paddy-farmers.jpg';
import heroWheat from '../assets/hero-wheat-harvest.jpg';
import heroDigital from '../assets/hero-digital-agri.jpg';
import heroMonsoon from '../assets/hero-monsoon-protection.jpg';

const SLIDES = [
  {
    id: 'slide-1',
    image: heroPaddy,
    alt: 'Indian farmers inspecting lush green paddy rice fields at golden sunrise',
    eyebrow: { en: 'Agricultural Analytics & Crop Protection', hi: 'कृषि विश्लेषण एवं फसल सुरक्षा' },
    headingPrefix: { en: 'Building a ', hi: 'भारतीय कृषि का ' },
    headingItalic: { en: 'Smarter Future', hi: 'सशक्त भविष्य' },
    headingSuffix: { en: ' for Indian Agriculture.', hi: ' निर्माण।' },
    text: {
      en: 'Connecting farmers, technology and agricultural intelligence through transparent digital ecosystems.',
      hi: 'पारदर्शी डिजिटल प्रणाली के माध्यम से किसानों, तकनीक और कृषि बुद्धिमत्ता को जोड़ना।',
    },
    primaryCta: { label: { en: 'Explore Digital Apps', hi: 'डिजिटल ऐप्स देखें' }, to: '/#digital-apps' },
    secondaryCta: { label: { en: 'View Dashboard', hi: 'डैशबोर्ड देखें' }, to: '/dashboard' },
    caption: '01 — Kharif Paddy Field Assessment',
  },
  {
    id: 'slide-2',
    image: heroWheat,
    alt: 'Indian farmer examining golden wheat ears in morning light during Rabi harvest season',
    eyebrow: { en: 'Kharif, Rabi & Horticultural Crops', hi: 'खरीफ, रबी एवं बागवानी फसलें' },
    headingPrefix: { en: 'Affordable ', hi: 'हर मौसम में ' },
    headingItalic: { en: 'Premium Caps', hi: 'किफायती प्रीमियम' },
    headingSuffix: { en: ' Across Every Season.', hi: ' दरें।' },
    text: {
      en: 'Maximum uniform farmer share of 2% for Kharif, 1.5% for Rabi, and 5% for commercial and horticultural crops under standard scheme norms.',
      hi: 'मानक योजना नियमों के अनुसार खरीफ के लिए अधिकतम 2%, रबी के लिए 1.5% और बागवानी फसलों के लिए 5% किसान अंशदान।',
    },
    primaryCta: { label: { en: 'Open Premium Calculator', hi: 'प्रीमियम कैलकुलेटर खोलें' }, to: '/premium-calculator' },
    secondaryCta: { label: { en: 'Operational Guidelines', hi: 'परिचालन दिशानिर्देश' }, to: '/documents?category=Guidelines' },
    caption: '02 — Rabi Wheat Harvest Monitoring',
  },
  {
    id: 'slide-3',
    image: heroDigital,
    alt: 'Agricultural field officer and farmer checking crop health on a tablet in a green field',
    eyebrow: { en: 'Technology-Enabled Crop Insurance', hi: 'प्रौद्योगिकी आधारित फसल बीमा' },
    headingPrefix: { en: 'Transparent ', hi: 'डिजिटल प्रणाली से ' },
    headingItalic: { en: 'Digital Assessments', hi: 'पारदर्शी आकलन' },
    headingSuffix: { en: ' for Every Farm.', hi: '।' },
    text: {
      en: 'Discover how AIDE enrollment, CCE App yield sampling, CLAP surveys, and WINDS weather networks modernize crop protection.',
      hi: 'जानें कि कैसे AIDE, CCE ऐप, CLAP सर्वेक्षण और WINDS मौसम नेटवर्क फसल सुरक्षा को आधुनिक बनाते हैं।',
    },
    primaryCta: { label: { en: 'Explore Crop Insurance', hi: 'फसल बीमा देखें' }, to: '/about' },
    secondaryCta: { label: { en: 'Farmer Services', hi: 'किसान सेवाएं' }, to: '/farmer-corner' },
    caption: '03 — Field Telemetry & Digital Sampling',
  },
  {
    id: 'slide-4',
    image: heroMonsoon,
    alt: 'Terraced green Indian farmland glistening after gentle monsoon rain',
    eyebrow: { en: '24x7 Farmer Assistance • Helpline 14447', hi: '24x7 किसान सहायता • हेल्पलाइन 14447' },
    headingPrefix: { en: 'Timely ', hi: 'मौसम एवं फसल क्षति की ' },
    headingItalic: { en: 'Crop Loss', hi: 'समय पर सूचना' },
    headingSuffix: { en: ' & Weather Guidance.', hi: '।' },
    text: {
      en: 'Report localized calamities such as hailstorms, inundation, or post-harvest cyclonic losses through verified official channels within 72 hours.',
      hi: 'ओलावृष्टि, जलभराव या फसल कटाई के बाद क्षति की सूचना 72 घंटे के भीतर आधिकारिक माध्यमों से देने की प्रक्रिया जानें।',
    },
    primaryCta: { label: { en: 'Crop Loss Guide', hi: 'फसल क्षति मार्गदर्शिका' }, to: '/crop-loss-reporting' },
    secondaryCta: { label: { en: 'Krishi Rakshak Support', hi: 'कृषि रक्षक सहायता' }, to: '/contact' },
    caption: '04 — Monsoon Weather Risk Protection',
  },
];

const COMPANION_ASSETS = [
  { src: heroWheat, alt: 'Rabi wheat crop', tag: 'Rabi • 1.5%' },
  { src: heroDigital, alt: 'Digital field analytics', tag: 'CCE • WINDS' },
  { src: heroMonsoon, alt: 'Monsoon farmland', tag: '72-Hr Guide' },
];

export default function HeroCarousel() {
  const { t, language } = usePortal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  const slide = SLIDES[activeIndex];

  const handleAnchorScroll = (e, to) => {
    if (to.startsWith('/#')) {
      e.preventDefault();
      document.getElementById(to.slice(2))?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Pick two companion images different from the active slide
  const companionOne = SLIDES[(activeIndex + 1) % SLIDES.length];
  const companionTwo = SLIDES[(activeIndex + 2) % SLIDES.length];
  const companionThree = SLIDES[(activeIndex + 3) % SLIDES.length];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured crop insurance highlights"
      className="relative w-full bg-[#B8CEB5]/25 overflow-hidden"
    >
      {/* Main Asymmetric Editorial Canvas */}
      <div className="portal-container py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Typography & Controls */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#792E46]" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#6F9272]">
                {t(slide.eyebrow)}
              </p>
            </div>

            <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-normal leading-[1.06] tracking-tight text-[#204B37]">
              {t(slide.headingPrefix)}
              <em className="italic text-[#792E46] font-normal">{t(slide.headingItalic)}</em>
              {t(slide.headingSuffix)}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[#204B37]/75 max-w-lg font-normal">
              {t(slide.text)}
            </p>

            {/* CTAs + Voice Readout */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {slide.primaryCta.to.startsWith('/#') ? (
                <MagneticButton
                  as="a"
                  href={slide.primaryCta.to}
                  onClick={(e) => handleAnchorScroll(e, slide.primaryCta.to)}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-5 py-3 text-xs sm:text-sm font-medium tracking-wide text-[#FFFFFF] hover:bg-[#183829] transition-colors"
                >
                  <span>{t(slide.primaryCta.label)}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </MagneticButton>
              ) : (
                <MagneticButton
                  as={Link}
                  to={slide.primaryCta.to}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-5 py-3 text-xs sm:text-sm font-medium tracking-wide text-[#FFFFFF] hover:bg-[#183829] transition-colors"
                >
                  <span>{t(slide.primaryCta.label)}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </MagneticButton>
              )}

              <Link
                to={slide.secondaryCta.to}
                className="inline-flex items-center gap-2 rounded-sm border border-[#6F9272] bg-[#FFFFFF] px-5 py-3 text-xs sm:text-sm font-medium tracking-wide text-[#204B37] hover:bg-[#B8CEB5]/45 transition-colors"
              >
                <span>{t(slide.secondaryCta.label)}</span>
              </Link>

              <VoiceSpeakButton
                textEn={`${slide.headingPrefix.en}${slide.headingItalic.en}${slide.headingSuffix.en} ${slide.text.en}`}
                textHi={`${slide.headingPrefix.hi}${slide.headingItalic.hi}${slide.headingSuffix.hi} ${slide.text.hi}`}
                className="py-2.5 px-3.5 text-xs"
              />
            </div>

            {/* Understated Carousel Pagination */}
            <div className="pt-5 border-t border-[#204B37]/12 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2" role="tablist" aria-label="Slide selection">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Go to slide ${idx + 1}: ${s.headingPrefix.en}${s.headingItalic.en}${s.headingSuffix.en}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-sm transition-all ${
                      idx === activeIndex
                        ? 'w-8 bg-[#204B37]'
                        : 'w-2.5 bg-[#C9D8C7] hover:bg-[#6F9272]'
                    }`}
                  />
                ))}
                <span className="ml-2 text-[11px] font-medium tracking-wider text-[#6F9272] uppercase tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] text-[#204B37] hover:border-[#204B37] hover:text-[#204B37] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] text-[#204B37] hover:border-[#204B37] hover:text-[#204B37] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Resume slide rotation' : 'Pause slide rotation'}
                  className="inline-flex items-center gap-1 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-2.5 h-8 text-[11px] font-medium tracking-wide text-[#204B37] hover:border-[#204B37] hover:text-[#204B37] transition-colors"
                >
                  {paused ? <Play className="w-3 h-3" strokeWidth={1.5} /> : <Pause className="w-3 h-3" strokeWidth={1.5} />}
                  <span className="hidden sm:inline">{paused ? 'Play' : 'Pause'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Asymmetric Multi-Size Editorial Photo Collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end">
              {/* Tall Primary Frame (Active Slide) */}
              <div className="col-span-12 sm:col-span-7 relative">
                <figure className="overflow-hidden rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-1.5">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#FFFFFF]">
                    {SLIDES.map((s, idx) => (
                      <img
                        key={s.id}
                        src={s.image}
                        alt={idx === activeIndex ? s.alt : ''}
                        aria-hidden={idx !== activeIndex}
                        className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 hover:scale-[1.03] ${
                          idx === activeIndex ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    ))}
                  </div>
                  <figcaption className="flex items-center justify-between pt-2 pb-1 px-1 text-[10px] uppercase tracking-[0.12em] text-[#6F9272]">
                    <span className="truncate">{slide.caption}</span>
                    <span className="text-[#204B37]/60 shrink-0 ml-2">India</span>
                  </figcaption>
                </figure>

                {/* Delicate Circular Thin-Line SVG Agricultural Seal */}
                <div
                  className="hidden sm:flex items-center justify-center absolute -top-6 -right-8 z-20 w-24 h-24 rounded-full bg-[#FFFFFF]/95 border border-[#C9D8C7] text-[#204B37]"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 120 120" className="w-full h-full p-1">
                    <defs>
                      <path
                        id="dhaanSealCircle"
                        d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                      />
                    </defs>
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="none"
                      stroke="#204B37"
                      strokeWidth="0.75"
                      strokeOpacity="0.45"
                    />
                    <text
                      fill="#204B37"
                      fontSize="8.2"
                      fontWeight="500"
                      letterSpacing="2.2"
                    >
                      <textPath href="#dhaanSealCircle" startOffset="0%">
                        DHAAN • 2026 • AGRI INTELLIGENCE •
                      </textPath>
                    </text>
                    <g transform="translate(60, 60)" stroke="#204B37" strokeWidth="1.2" fill="none">
                      <path d="M0 10V-9" />
                      <path d="M0 3c-5-2-8-6-8-10 4 1 7 4 8 8" />
                      <path d="M0 0c5-2 8-6 8-10-4 1-7 4-8 8" />
                      <circle cx="0" cy="0" r="16" strokeOpacity="0.35" strokeWidth="0.8" />
                    </g>
                  </svg>
                </div>
              </div>

              {/* Companion Stacked Frames */}
              <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-4 sm:pb-6">
                <figure className="overflow-hidden rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-1">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-sm">
                    <img
                      src={companionOne.image}
                      alt={companionOne.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-1 pt-1.5 pb-0.5 text-[10px] uppercase tracking-[0.12em] text-[#6F9272] truncate">
                    {language === 'hi' ? 'फसल बीमा' : COMPANION_ASSETS[activeIndex % 3].tag}
                  </figcaption>
                </figure>

                <figure className="overflow-hidden rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-1">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-sm">
                    <img
                      src={companionTwo.image}
                      alt={companionTwo.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-1 pt-1.5 pb-0.5 text-[10px] uppercase tracking-[0.12em] text-[#6F9272] truncate">
                    {companionThree.caption.split('—')[1]?.trim() || 'Field Archive'}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Fine-Hairline Editorial Strip */}
      <div className="border-y border-[#204B37]/15 bg-[#FFFFFF] text-[#204B37]">
        <div className="portal-container py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5 tracking-wide">
              <Sprout className="w-3.5 h-3.5 text-[#204B37] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-[#6F9272] uppercase tracking-wider">Kharif Cap</span>
              <strong className="font-semibold text-[#204B37]">2%</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 tracking-wide">
              <Sprout className="w-3.5 h-3.5 text-[#204B37] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-[#6F9272] uppercase tracking-wider">Rabi Cap</span>
              <strong className="font-semibold text-[#204B37]">1.5%</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 tracking-wide">
              <span className="text-[#6F9272] uppercase tracking-wider">Horticultural</span>
              <strong className="font-semibold text-[#204B37]">5%</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#792E46] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-[#204B37]/75">Helpline</span>
              <a href="tel:14447" className="font-semibold text-[#792E46] hover:underline tracking-wide">
                14447
              </a>
            </span>
            <Link
              to="/crop-loss-reporting"
              className="hidden sm:inline-flex items-center gap-1.5 text-[#204B37] font-medium hover:underline tracking-wide"
            >
              <CloudRain className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>72-Hr Crop Loss Guide →</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
