import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ChevronDown,
  GraduationCap,
  PlayCircle,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { GlideTabs } from '../components/MotionPrimitives';
import { VoiceSpeakButton } from '../components/VisualAssist';
import { OFFICIAL_LINKS } from '../data/officialLinks';

const FAQS = [
  {
    category: 'Enrollment',
    q: 'Who is eligible to enroll under PMFBY?',
    a: 'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas are eligible. Verify active state notifications and cut-off dates on pmfby.gov.in.',
  },
  {
    category: 'Enrollment',
    q: 'Is crop insurance mandatory for loanee (KCC) farmers?',
    a: 'Under revamped PMFBY norms, participation is voluntary subject to state opt-out procedures and bank notification timelines prior to the seasonal cut-off date.',
  },
  {
    category: 'Premium',
    q: 'How much premium does a farmer have to pay?',
    a: 'Maximum uniform farmer share is 2% of Sum Insured for Kharif food/oilseed crops, 1.5% for Rabi crops, and 5% for annual commercial and horticultural crops. The balance actuarial premium is subsidized by Central and State Governments.',
  },
  {
    category: 'Claims & Losses',
    q: 'What is the deadline to report a localized crop loss?',
    a: 'Localized calamities (hailstorm, landslide, inundation, cloudburst, natural fire) and post-harvest cyclonic losses should be reported within 72 hours via the official Crop Loss Reporting portal, Crop Insurance App, or Krishi Rakshak Helpline (14447).',
  },
  {
    category: 'Claims & Losses',
    q: 'How can I track my application or claim status?',
    a: 'Keep your Application/Policy Receipt Number ready and open the official PMFBY Application Search (pmfby.gov.in/applicationSearch) or call the toll-free helpline 14447.',
  },
];

const CATEGORIES = ['All', 'Enrollment', 'Premium', 'Claims & Losses'];

export default function HelpFaqPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [openIdx, setOpenIdx] = useState(0);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (q && !item.q.toLowerCase().includes(q) && !item.a.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, category]);

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Help & FAQs' }]} />

      <section className="border-b border-[#204B37]/15 bg-[#FFFFFF] text-[#204B37] py-12 sm:py-16">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
              Support, Learning & Official Policies
            </p>
            <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight">
              Help, FAQs & Learning Resources
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#204B37]/70">
              Find clear answers to common crop insurance questions, access official tutorials and
              the PMFBY Learning Management System, and review official policy documents.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <VoiceSpeakButton
              textEn="Help and Frequently Asked Questions. Tap any question below to see the answer about who can enroll, how much premium you pay, and how to report crop loss within 72 hours."
              textHi="सहायता और अक्सर पूछे जाने वाले प्रश्न। कौन बीमा करा सकता है, प्रीमियम कितना है और 72 घंटे में नुकसान की सूचना कैसे दें — यह जानने के लिए नीचे किसी भी प्रश्न पर दबाएं।"
            />
            <a
              href={OFFICIAL_LINKS.faq}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183829] shrink-0"
            >
              <span>Official PMFBY FAQs</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <div className="portal-container py-10 space-y-12">
        {/* Searchable FAQs */}
        <section className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-[#204B37]">Frequently Asked Questions</h2>
            <div className="relative w-full md:w-80">
              <label htmlFor="faq-search" className="sr-only">
                Search FAQs
              </label>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#204B37]/70" />
              <input
                id="faq-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions..."
                className="w-full rounded-sm border border-[#C9D8C7] bg-white pl-9 pr-3 py-2 text-sm"
              />
            </div>
          </div>

          <GlideTabs
            ariaLabel="FAQ Categories"
            variant="pills"
            value={category}
            onChange={(cat) => {
              setCategory(cat);
              setOpenIdx(0);
            }}
            items={CATEGORIES.map((cat) => ({ id: cat, label: cat }))}
          />

          <div className="space-y-3">
            {filteredFaqs.length === 0 ? (
              <div className="rounded-sm border border-[#C9D8C7] bg-white p-8 text-center text-sm text-[#204B37]/70">
                No FAQs matched your search.
              </div>
            ) : (
              filteredFaqs.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-sm border border-[#C9D8C7] bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left hover:bg-[#FFFFFF] transition-colors"
                    >
                      <div>
                        <span className="inline-block rounded bg-[#B8CEB5] px-2 py-0.5 text-[10px] font-bold uppercase text-[#204B37] mb-1">
                          {item.category}
                        </span>
                        <p className="text-sm sm:text-base font-bold text-[#204B37]">{item.q}</p>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#204B37] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#C9D8C7]/60 bg-[#FFFFFF] px-5 py-4 text-sm leading-relaxed text-[#204B37]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Learning Management System (LMS) */}
        <section id="learning" className="scroll-mt-32 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-6 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-[#204B37] flex items-center gap-2">
                <GraduationCap className="w-6 h-6 text-[#204B37]" />
                Learning Management System (LMS) & Official Tutorials
              </h2>
              <p className="mt-1 text-sm text-[#204B37]/70">
                Role-based e-learning modules and downloadable manuals published by PMFBY.
              </p>
            </div>
            <a
              href={OFFICIAL_LINKS.lms}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#204B37] px-4 py-2 text-xs font-semibold text-white hover:bg-[#183829] shrink-0"
            >
              <span>Open Official LMS</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: 'CCE App Primary Worker Manual',
                url: OFFICIAL_LINKS.pdfCcePrimaryWorker,
                desc: 'Official PDF tutorial for field workers executing geo-tagged Crop Cutting Experiments.',
              },
              {
                title: 'District CCE User Manual',
                url: OFFICIAL_LINKS.pdfDistrictCceManual,
                desc: 'Official PDF manual for district administrators reviewing CCE submissions.',
              },
              {
                title: 'Commercial Bank User Manual',
                url: OFFICIAL_LINKS.pdfCommercialBankManual,
                desc: 'Official PDF guide for bank branches managing farmer crop insurance enrollment.',
              },
            ].map((mod) => (
              <a
                key={mod.title}
                href={mod.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-[#C9D8C7] bg-white p-4 hover:border-[#204B37] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#204B37] mb-2">
                    <PlayCircle className="w-4 h-4" />
                    <span className="text-xs font-semibold">Official PDF</span>
                  </div>
                  <h3 className="text-sm font-bold text-[#204B37]">{mod.title}</h3>
                  <p className="mt-1.5 text-xs text-[#204B37]/70 leading-relaxed">{mod.desc}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#204B37]">
                  <span>Download Manual</span>
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Official Policies */}
        <section id="policies" className="scroll-mt-32 rounded-sm border border-[#C9D8C7] bg-white p-6 sm:p-7 space-y-4">
          <h2 className="font-serif-editorial text-2xl font-normal text-[#204B37] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#204B37]" />
            Official Policies & Accessibility
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { label: 'Privacy Policy', url: OFFICIAL_LINKS.privacyPolicy },
              { label: 'Website Policy & Terms', url: OFFICIAL_LINKS.websitePolicy },
              { label: 'Copyright Policy', url: OFFICIAL_LINKS.copyrightPolicy },
              { label: 'Accessibility Statement', url: OFFICIAL_LINKS.accessibility },
              { label: 'Official Sitemap', url: OFFICIAL_LINKS.sitemap },
              { label: 'GIGW Audit Certificate (PDF)', url: OFFICIAL_LINKS.pdfGigwAudit },
            ].map((pol) => (
              <a
                key={pol.label}
                href={pol.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-4 py-3 text-sm font-semibold text-[#204B37] hover:border-[#204B37] hover:bg-[#FFFFFF]"
              >
                <span>{pol.label}</span>
                <ExternalLink className="w-4 h-4 text-[#204B37] shrink-0" />
              </a>
            ))}
          </div>
        </section>

        {/* Portal Sitemap */}
        <section id="sitemap" className="scroll-mt-32 rounded-sm border border-[#C9D8C7] bg-white p-6">
          <h2 className="font-serif-editorial text-2xl font-normal text-[#204B37] mb-4">Sitemap</h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm">
            {[
              { label: 'Home', to: '/' },
              { label: 'About PMFBY', to: '/about' },
              { label: 'Farmer Corner', to: '/farmer-corner' },
              { label: 'Premium Calculator', to: '/premium-calculator' },
              { label: 'Application Status', to: '/application-status' },
              { label: 'Crop Loss Reporting', to: '/crop-loss-reporting' },
              { label: 'Documents & Guidelines', to: '/documents' },
              { label: 'Tutorials & Learning Centre', to: '/tutorials' },
              { label: 'Dashboard', to: '/dashboard' },
              { label: 'Insurance Directory', to: '/insurance-directory' },
              { label: 'Help & FAQs', to: '/help' },
              { label: 'Contact & Support', to: '/contact' },
            ].map((s) => (
              <li key={s.to}>
                <Link
                  to={s.to}
                  className="text-[#204B37] font-medium hover:underline hover:text-[#204B37]"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
