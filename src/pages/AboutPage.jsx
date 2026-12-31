import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Target,
  Sprout,
  CloudRain,
  Wheat,
  Users,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { FarmerPictogram, VoiceSpeakButton } from '../components/VisualAssist';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function AboutPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'About PMFBY' }]} />

      <section className="border-b border-[#204B37]/15 bg-[#FFFFFF] text-[#204B37] py-12 sm:py-16">
        <div className="portal-container flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
              Scheme Overview
            </p>
            <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight">
              About Pradhan Mantri Fasal Bima Yojana (PMFBY)
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#204B37]/70 leading-relaxed">
              Launched to support sustainable agricultural production, PMFBY provides affordable
              comprehensive crop insurance protection against non-preventable natural risks from
              pre-sowing to post-harvest stages.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <FarmerPictogram kind="shield" size="md" />
            <VoiceSpeakButton
              textEn="About Pradhan Mantri Fasal Bima Yojana. PMFBY protects farmers against crop loss from drought, floods, hailstorms, pests, and post-harvest rain. Farmers pay at most 2 percent premium for Kharif, 1.5 percent for Rabi, and 5 percent for commercial crops."
              textHi="प्रधानमंत्री फसल बीमा योजना की जानकारी। यह योजना सूखा, बाढ़, ओलावृष्टि, कीट और कटाई के बाद बारिश से फसल नुकसान की भरपाई करती है। किसान खरीफ में अधिकतम 2 प्रतिशत, रबी में 1.5 प्रतिशत और व्यावसायिक फसलों में 5 प्रतिशत प्रीमियम देते हैं।"
            />
          </div>
        </div>
      </section>

      <div className="portal-container py-10 space-y-10">
        {/* Summary Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-sm border border-[#C9D8C7] bg-white p-6 sm:p-7 space-y-4">
            <h2 className="text-2xl font-bold text-[#204B37]">
              One Nation – One Crop – One Premium Philosophy
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#204B37]">
              Pradhan Mantri Fasal Bima Yojana (PMFBY), administered by the Ministry of Agriculture
              and Farmers Welfare, Government of India, aims to stabilize farmer incomes and promote
              adoption of modern agricultural practices by cushioning crop losses caused by drought,
              floods, unseasonal rain, pests, hailstorms, and localized calamities.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#204B37]">
              Farmers pay a very low uniform maximum premium share, while the balance actuarial
              premium subsidy is shared between the Central and State Governments as per approved
              operational guidelines.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/premium-calculator"
                className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]"
              >
                <span>Open Premium Calculator</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={OFFICIAL_LINKS.aboutUs}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#204B37] px-4 py-2.5 text-sm font-semibold text-[#204B37] hover:bg-[#FFFFFF]"
              >
                <span>Official About PMFBY Page</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <aside className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-6 space-y-4">
            <h3 className="text-base font-bold text-[#204B37] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#204B37]" />
              Uniform Farmer Premium Caps
            </h3>
            <div className="space-y-3">
              {[
                { season: 'Kharif Season (All Food & Oilseeds)', rate: 'Max 2.0%' },
                { season: 'Rabi Season (All Food & Oilseeds)', rate: 'Max 1.5%' },
                { season: 'Annual Commercial / Horticultural', rate: 'Max 5.0%' },
              ].map((item) => (
                <div key={item.season} className="rounded-sm border border-[#C9D8C7] bg-white p-3.5">
                  <p className="text-xs font-medium text-[#204B37]/70">{item.season}</p>
                  <p className="mt-1 font-serif-editorial text-2xl font-normal text-[#204B37]">{item.rate}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#204B37]/70">
              Farmers pay the capped percentage or actuarial rate, whichever is lower.
            </p>
          </aside>
        </section>

        {/* Objectives */}
        <section id="objectives" className="scroll-mt-32">
          <h2 className="text-2xl font-bold text-[#204B37] mb-5 flex items-center gap-2">
            <Target className="w-6 h-6 text-[#204B37]" />
            Core Objectives
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Financial Support',
                text: 'Provide insurance coverage and financial relief to farmers facing crop loss or damage from unforeseen natural events.',
              },
              {
                icon: Users,
                title: 'Income Stability',
                text: 'Stabilize farm income so growers can continue farming sustainably across uncertain monsoon and weather cycles.',
              },
              {
                icon: Sprout,
                title: 'Modern Practices',
                text: 'Encourage adoption of innovative, climate-resilient, and scientifically informed agricultural techniques.',
              },
              {
                icon: Wheat,
                title: 'Credit Flow',
                text: 'Ensure sustained flow of institutional agricultural credit to support food security and crop diversification.',
              },
            ].map((obj) => {
              const Icon = obj.icon;
              return (
                <div key={obj.title} className="rounded-sm border border-[#C9D8C7] bg-white p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#FFFFFF] text-[#204B37]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#204B37]">{obj.title}</h3>
                  <p className="mt-1.5 text-sm text-[#204B37]/70 leading-relaxed">{obj.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Risk Coverage Stages */}
        <section className="rounded-sm border border-[#C9D8C7] bg-white p-6 sm:p-7">
          <h2 className="text-2xl font-bold text-[#204B37] mb-4 flex items-center gap-2">
            <CloudRain className="w-6 h-6 text-[#204B37]" />
            Risks Covered Across the Crop Cycle
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                stage: '1. Prevented Sowing',
                desc: 'Adverse seasonal conditions preventing sowing or planting in notified areas.',
              },
              {
                stage: '2. Standing Crop',
                desc: 'Yield losses due to non-preventable risks: drought, dry spells, floods, pests, storms, and natural fires.',
              },
              {
                stage: '3. Post-Harvest Losses',
                desc: 'Coverage up to 14 days after harvesting for crops left drying in cut-and-spread condition against cyclone/unseasonal rain.',
              },
              {
                stage: '4. Localized Calamities',
                desc: 'Hailstorm, landslide, inundation, cloud burst, and natural fire affecting individual notified farms.',
              },
            ].map((r) => (
              <div key={r.stage} className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-4">
                <h3 className="text-sm font-bold text-[#204B37]">{r.stage}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#204B37]/70">{r.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Eligibility */}
        <section id="eligibility" className="scroll-mt-32 rounded-sm border border-[#C9D8C7] bg-white p-6 sm:p-7">
          <h2 className="text-2xl font-bold text-[#204B37] mb-4">Eligibility & Seasons</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[#204B37]">
            {[
              'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas.',
              'Both loanee farmers (with KCC/crop loans) and non-loanee farmers may participate voluntarily as per revamped norms.',
              'Valid land possession records, Aadhaar/e-KYC, active bank account, and sowing declaration are required.',
              'Participation varies by state/UT; check active notified districts and deadlines on the official portal.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#204B37] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-5 border-t border-[#C9D8C7] flex flex-wrap gap-3">
            <a
              href={OFFICIAL_LINKS.operationalGuidelinesPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#FFFFFF] border border-[#C9D8C7] px-4 py-2 text-sm font-semibold text-[#204B37] hover:bg-[#FFFFFF]"
            >
              <span>Download Operational Guidelines (PDF)</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              to="/farmer-corner"
              className="rounded-sm bg-[#204B37] px-4 py-2 text-sm font-semibold text-white hover:bg-[#183829]"
            >
              Go to Farmer Corner
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
