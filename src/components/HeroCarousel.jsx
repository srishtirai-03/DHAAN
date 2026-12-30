import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import heroPaddy from '../assets/hero-paddy-farmers.jpg';
import heroWheat from '../assets/hero-wheat-harvest.jpg';
import heroDigital from '../assets/hero-digital-agri.jpg';
import heroMonsoon from '../assets/hero-monsoon-protection.jpg';

const SLIDES = [
  {
    id: 'slide-1',
    image: heroPaddy,
    alt: 'Indian farmers inspecting lush green paddy rice fields at golden sunrise',
    eyebrow: { en: 'Pradhan Mantri Fasal Bima Yojana', hi: 'प्रधानमंत्री फसल बीमा योजना' },
    heading: {
      en: 'Protecting Farmers. Securing Agriculture.',
      hi: 'किसानों की सुरक्षा। कृषि का संरक्षण।',
    },
    text: {
      en: 'Access crop insurance services, understand your coverage and stay informed about agricultural protection schemes.',
      hi: 'फसल बीमा सेवाओं तक पहुंचें, अपने कवरेज को समझें और कृषि सुरक्षा योजनाओं की जानकारी प्राप्त करें।',
    },
    primaryCta: { label: { en: 'Explore Crop Insurance', hi: 'फसल बीमा देखें' }, to: '/about' },
    secondaryCta: { label: { en: 'Farmer Services', hi: 'किसान सेवाएं' }, to: '/farmer-corner' },
  },
  {
    id: 'slide-2',
    image: heroWheat,
    alt: 'Indian farmer examining golden wheat ears in morning light during Rabi harvest season',
    eyebrow: { en: 'Kharif, Rabi & Horticultural Crops', hi: 'खरीफ, रबी एवं बागवानी फसलें' },
    heading: {
      en: 'Affordable Premium Caps Across Every Season',
      hi: 'हर मौसम में किफायती प्रीमियम दरें',
    },
    text: {
      en: 'Maximum uniform farmer share of 2% for Kharif, 1.5% for Rabi, and 5% for commercial and horticultural crops under standard scheme norms.',
      hi: 'मानक योजना नियमों के अनुसार खरीफ के लिए अधिकतम 2%, रबी के लिए 1.5% और बागवानी फसलों के लिए 5% किसान अंशदान।',
    },
    primaryCta: { label: { en: 'Open Premium Calculator', hi: 'प्रीमियम कैलकुलेटर खोलें' }, to: '/premium-calculator' },
    secondaryCta: { label: { en: 'Operational Guidelines', hi: 'परिचालन दिशानिर्देश' }, to: '/documents?category=Guidelines' },
  },
  {
    id: 'slide-3',
    image: heroDigital,
    alt: 'Agricultural field officer and farmer checking crop health on a tablet in a green field',
    eyebrow: { en: 'Technology-Enabled Crop Insurance', hi: 'प्रौद्योगिकी आधारित फसल बीमा' },
    heading: {
      en: 'Transparent Assessments with Digital Ecosystems',
      hi: 'डिजिटल प्रणाली से पारदर्शी आकलन',
    },
    text: {
      en: 'Discover how AIDE enrollment, CCE App yield sampling, CLAP surveys, and WINDS weather networks modernize crop protection.',
      hi: 'जानें कि कैसे AIDE, CCE ऐप, CLAP सर्वेक्षण और WINDS मौसम नेटवर्क फसल सुरक्षा को आधुनिक बनाते हैं।',
    },
    primaryCta: { label: { en: 'Explore Digital Apps', hi: 'डिजिटल ऐप्स देखें' }, to: '/#digital-apps' },
    secondaryCta: { label: { en: 'View Dashboard', hi: 'डैशबोर्ड देखें' }, to: '/dashboard' },
  },
  {
    id: 'slide-4',
    image: heroMonsoon,
    alt: 'Terraced green Indian farmland glistening after gentle monsoon rain',
    eyebrow: { en: '24x7 Farmer Assistance • Helpline 14447', hi: '24x7 किसान सहायता • हेल्पलाइन 14447' },
    heading: {
      en: 'Timely Guidance for Weather & Crop Loss Reporting',
      hi: 'मौसम एवं फसल क्षति की समय पर सूचना',
    },
    text: {
      en: 'Report localized calamities such as hailstorms, inundation, or post-harvest cyclonic losses through verified official channels within 72 hours.',
      hi: 'ओलावृष्टि, जलभराव या फसल कटाई के बाद क्षति की सूचना 72 घंटे के भीतर आधिकारिक माध्यमों से देने की प्रक्रिया जानें।',
    },
    primaryCta: { label: { en: 'Crop Loss Guide', hi: 'फसल क्षति मार्गदर्शिका' }, to: '/crop-loss-reporting' },
    secondaryCta: { label: { en: 'Krishi Rakshak Support', hi: 'कृषि रक्षक सहायता' }, to: '/contact' },
  },
];

export default function HeroCarousel() {
  const { t } = usePortal();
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

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured crop insurance highlights"
      className="relative w-full overflow-hidden bg-[#DCE8C3]"
    >
      {/* Background images with smooth fade */}
      <div className="relative min-h-[430px] sm:min-h-[470px] lg:min-h-[500px] flex items-center">
        {SLIDES.map((s, idx) => (
          <img
            key={s.id}
            src={s.image}
            alt={idx === activeIndex ? s.alt : ''}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
              idx === activeIndex ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}

        {/* Light sage-green frosted scrim for crisp readability over sunlit photography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(233,239,218,0.94) 0%, rgba(233,239,218,0.78) 46%, rgba(233,239,218,0.14) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Slide Content */}
        <div className="relative z-10 portal-container py-14 sm:py-16 lg:py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#8DBB55] bg-[#F5E9B5]/95 px-3.5 py-1 text-xs font-semibold text-[#24451F] shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-[#4F7F2B] shrink-0" aria-hidden="true" />
              <span>{t(slide.eyebrow)}</span>
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight tracking-tight text-[#24451F]">
              {t(slide.heading)}
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#24451F]/90 font-medium max-w-xl">
              {t(slide.text)}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              {slide.primaryCta.to.startsWith('/#') ? (
                <a
                  href={slide.primaryCta.to}
                  onClick={(e) => handleAnchorScroll(e, slide.primaryCta.to)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#4F7F2B] px-5 py-3 text-sm sm:text-base font-bold text-[#FFFFFF] hover:bg-[#3E6621] transition-colors shadow-sm"
                >
                  <span>{t(slide.primaryCta.label)}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to={slide.primaryCta.to}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#4F7F2B] px-5 py-3 text-sm sm:text-base font-bold text-[#FFFFFF] hover:bg-[#3E6621] transition-colors shadow-sm"
                >
                  <span>{t(slide.primaryCta.label)}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}

              <Link
                to={slide.secondaryCta.to}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-[#4F7F2B] bg-[#FFF8E5]/90 px-5 py-2.5 text-sm sm:text-base font-semibold text-[#24451F] hover:bg-[#F5E9B5] transition-colors backdrop-blur-[2px]"
              >
                <span>{t(slide.secondaryCta.label)}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Prev / Next arrow controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="hidden sm:inline-flex absolute left-3 lg:left-5 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-10 h-10 rounded-full bg-white/85 border border-[#A9B77B] text-[#24451F] hover:bg-[#E9EFDA] transition-colors shadow-xs"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="hidden sm:inline-flex absolute right-3 lg:right-5 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-10 h-10 rounded-full bg-white/85 border border-[#A9B77B] text-[#24451F] hover:bg-[#E9EFDA] transition-colors shadow-xs"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom dots + pause button */}
        <div className="absolute bottom-4 left-0 right-0 z-20">
          <div className="portal-container flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Slide selection">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Go to slide ${idx + 1}: ${s.heading.en}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === activeIndex
                      ? 'w-8 bg-[#4F7F2B]'
                      : 'w-2.5 bg-white/85 border border-[#4F7F2B]/50 hover:bg-[#8DBB55]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="sm:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/85 border border-[#A9B77B] text-[#24451F]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="sm:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/85 border border-[#A9B77B] text-[#24451F]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume slide rotation' : 'Pause slide rotation'}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#A9B77B] px-3 py-1 text-xs font-semibold text-[#24451F] hover:bg-[#E9EFDA] transition-colors"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{paused ? 'Play' : 'Pause'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Essential Service Info Strip Outside Carousel */}
      <div className="border-t border-b border-[#A9B77B] bg-[#DCE8C3] text-[#24451F]">
        <div className="portal-container py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>
              <strong className="text-[#4F7F2B]">Kharif Cap:</strong> 2%
            </span>
            <span>
              <strong className="text-[#4F7F2B]">Rabi Cap:</strong> 1.5%
            </span>
            <span>
              <strong className="text-[#4F7F2B]">Horticultural / Commercial:</strong> 5%
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#24451F]">
              Krishi Rakshak Helpline:{' '}
              <a href="tel:14447" className="font-bold text-[#7D4447] hover:underline">
                14447
              </a>
            </span>
            <Link
              to="/crop-loss-reporting"
              className="hidden sm:inline text-[#4F7F2B] font-bold hover:underline"
            >
              72-Hr Crop Loss Guide →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
