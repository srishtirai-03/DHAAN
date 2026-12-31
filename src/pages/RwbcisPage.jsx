import { Link } from 'react-router-dom';
import {
  CloudSun,
  CloudOff,
  CloudRain,
  Sun,
  Thermometer,
  Droplets,
  Wind,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  Calculator,
  Radio,
  Scale,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { FarmerPictogram, VoiceSpeakButton } from '../components/VisualAssist';
import {
  RWBCIS_OVERVIEW,
  RWBCIS_STEPS,
  RWBCIS_WEATHER_PARAMETERS,
  SCHEME_COMPARISON_ROWS,
} from '../data/rwbcisData';
import { OFFICIAL_LINKS } from '../data/officialLinks';

const PARAM_ICONS = {
  CloudOff,
  CloudRain,
  Sun,
  Thermometer,
  Droplets,
  Wind,
};

export default function RwbcisPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Schemes', to: '/#schemes' }, { label: 'RWBCIS' }]} />

      {/* Header Banner */}
      <section className="border-b border-[#204B37]/15 bg-[#FFFFFF] text-[#204B37] py-12 sm:py-16">
        <div className="portal-container flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-2">
              <FarmerPictogram kind="weather" size="sm" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
                Weather-Index-Based Crop Insurance • Official Guidelines
              </p>
            </div>
            <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight leading-tight">
              {RWBCIS_OVERVIEW.fullName}
            </h1>
            <p className="mt-3 text-base text-[#204B37]/70 leading-relaxed">
              Protects insured farmers against financial loss from adverse weather events using
              verified Automatic Weather Station (AWS) and Automatic Rain Gauge (ARG) data as a
              proxy for crop yield loss.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <VoiceSpeakButton
              textEn="Restructured Weather-Based Crop Insurance Scheme, RWBCIS. It uses local weather station data like rainfall, temperature, humidity, and wind speed to calculate payouts automatically without waiting for manual crop cutting."
              textHi="मौसम आधारित फसल बीमा योजना, आरडब्ल्यूबीसीआईएस। इसमें स्थानीय मौसम केंद्र से बारिश, तापमान, नमी और हवा की गति देखकर नुकसान की गणना होती है और फसल कटाई प्रयोग का इंतजार नहीं करना पड़ता।"
            />
            <a
              href={OFFICIAL_LINKS.rwbcisGuidelinesPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]"
            >
              <BookOpen className="w-4 h-4" />
              <span>Revised Guidelines (PDF)</span>
            </a>
            <Link
              to="/premium-calculator?scheme=RWBCIS"
              className="inline-flex items-center gap-2 rounded-sm border border-[#204B37] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#204B37] hover:bg-[#FFFFFF]"
            >
              <Calculator className="w-4 h-4" />
              <span>RWBCIS Calculator</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="portal-container py-10 space-y-10">
        {/* A. Introduction */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-sm border border-[#C9D8C7] bg-white p-6 sm:p-7 space-y-4">
            <h2 className="text-2xl font-bold text-[#204B37]">What is RWBCIS?</h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#204B37]">
              {RWBCIS_OVERVIEW.keyPrinciple}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#204B37]">
              Instead of waiting solely for physical Crop Cutting Experiments (CCEs) to assess
              losses, RWBCIS divides the crop life cycle into phenological phases and sets
              predefined weather trigger thresholds inside a notified <strong>Term Sheet</strong>.
              When certified weather data breaches a trigger, all insured farmers growing that
              notified crop in the mapped <strong>Reference Weather Unit Area (RUA)</strong> are
              assessed on the same area-approach basis.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/premium-calculator?scheme=RWBCIS"
                className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]"
              >
                <span>Check RWBCIS Calculator & Availability</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={OFFICIAL_LINKS.windsPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#204B37] px-4 py-2.5 text-sm font-semibold text-[#204B37] hover:bg-[#FFFFFF]"
              >
                <span>Explore WINDS Weather Portal</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <aside className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-6 space-y-3.5">
            <h3 className="text-base font-bold text-[#204B37] flex items-center gap-2">
              <Radio className="w-5 h-5 text-[#204B37]" />
              Core Architecture (Guidelines)
            </h3>
            {[
              { label: 'Unit of Insurance', value: RWBCIS_OVERVIEW.unitApproach },
              { label: 'Primary Weather Source', value: RWBCIS_OVERVIEW.primaryStation },
              { label: 'Backup Safeguard', value: RWBCIS_OVERVIEW.backupStation },
            ].map((item) => (
              <div key={item.label} className="rounded-sm border border-[#C9D8C7] bg-white p-3.5">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#204B37]">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#204B37]">{item.value}</p>
              </div>
            ))}
          </aside>
        </section>

        {/* B. How RWBCIS Works — 6-step Flowchart */}
        <section className="rounded-sm border border-[#C9D8C7] bg-white p-6 sm:p-7 space-y-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
              Step-by-Step Weather-Index Flow
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#204B37]">How RWBCIS Works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {RWBCIS_STEPS.map((s) => (
              <div key={s.step} className="relative rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-5">
                <span className="inline-block rounded-full bg-[#B8CEB5] px-2.5 py-0.5 text-[11px] font-bold text-[#204B37]">
                  {s.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#204B37]">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#204B37]/70">{s.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-4 py-3.5 text-xs sm:text-sm text-[#204B37]">
            <strong>Official Claim Formula (Para 21.5):</strong>{' '}
            <code className="font-semibold">{RWBCIS_OVERVIEW.claimFormula}</code> — multiplied by
            number of insured units (hectares), capped at the phase policy limit.
          </div>
        </section>

        {/* C. Weather Parameters */}
        <section className="space-y-5">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
              Indicative Perils • Para 5.2 of Revised Guidelines
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#204B37] flex items-center gap-2">
              <CloudSun className="w-6 h-6 text-[#204B37]" />
              Weather Parameters Covered
            </h2>
            <p className="mt-1 text-sm text-[#204B37]/70">
              Not every crop or state covers all parameters below. Actual perils, trigger strike/exit
              values, and reference periods are notified per crop and RUA by the State Government
              and State Level Technical Committee (SLTC).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {RWBCIS_WEATHER_PARAMETERS.map((param) => {
              const Icon = PARAM_ICONS[param.icon] || CloudSun;
              return (
                <article key={param.id} className="rounded-sm border border-[#C9D8C7] bg-white p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#FFFFFF] text-[#204B37]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="rounded bg-[#FFFFFF] border border-[#C9D8C7] px-2 py-0.5 text-[10px] font-semibold text-[#204B37]/70">
                      {param.guidelineRef}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#204B37]">{param.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#204B37]/70">{param.description}</p>
                </article>
              );
            })}
          </div>

          {/* Add-on Cover & Confidentiality Callout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-5 text-xs leading-relaxed text-[#204B37] flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#204B37] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-[#204B37]">Optional Add-on / Index-Plus Covers</h3>
                <p className="mt-1">{RWBCIS_OVERVIEW.addOnNote}</p>
              </div>
            </div>
            <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-5 text-xs leading-relaxed text-[#204B37] flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#204B37] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-[#204B37]">Term Sheet Transparency Rule (Para 23.2)</h3>
                <p className="mt-1">{RWBCIS_OVERVIEW.termSheetNote}</p>
              </div>
            </div>
          </div>
        </section>

        {/* D & E. Benefits, Eligibility & Enrollment */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-sm border border-[#C9D8C7] bg-white p-6 space-y-4">
            <h2 className="font-serif-editorial text-2xl font-normal text-[#204B37]">Key Scheme Benefits</h2>
            <ul className="space-y-2.5 text-sm text-[#204B37]">
              {[
                'Protection against adverse weather conditions correlated with crop yield loss.',
                'Weather-index-based assessment using certified, calibrated AWS/ARG station readings.',
                'Reduced reliance on conventional crop-cutting surveys for standard weather-index claims.',
                'Phase-wise protection aligned to critical crop growth stages (phenology).',
                'No individual farmer loss intimation required for standard weather-index perils (Para 5.2.7).',
              ].map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#204B37] shrink-0 mt-1" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-sm border border-[#C9D8C7] bg-white p-6 space-y-4">
            <h2 className="font-serif-editorial text-2xl font-normal text-[#204B37]">Eligibility, Premiums & Enrollment</h2>
            <ul className="space-y-2.5 text-sm text-[#204B37]">
              {[
                'Eligible farmers follow Para 3 of Revised PMFBY Guidelines (loanee & non-loanee cultivators, sharecroppers, tenant farmers in notified RUAs).',
                'Covers Food crops (cereals, millets, pulses), Oilseeds, and Annual Commercial / Horticultural crops approved by SLTC.',
                'Base premium caps align with PMFBY Para 13 (max 2% Kharif, 1.5% Rabi, 5% Commercial/Horticultural). Optional add-on premium is borne by willing farmers unless State subsidizes.',
                'Documents: Aadhaar e-KYC, bank passbook, land/tenancy records, and sowing declaration.',
                'Enroll via official PMFBY Registration portal, banks, CSCs, or AIDE App before State seasonal cut-off dates.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#204B37] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PMFBY vs RWBCIS Comparison Table */}
        <section className="rounded-sm border border-[#C9D8C7] bg-white overflow-hidden">
          <div className="border-b border-[#C9D8C7] bg-[#FFFFFF] px-6 py-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#204B37] flex items-center gap-2">
              <Scale className="w-5 h-5 text-[#204B37]" />
              PMFBY vs RWBCIS – Side-by-Side Comparison
            </h2>
            <Link to="/about" className="text-xs font-bold text-[#204B37] hover:underline">
              Explore PMFBY Page →
            </Link>
          </div>
          <div className="overflow-x-auto portal-scroll">
            <table className="w-full text-left text-sm min-w-[640px]">
              <thead className="bg-[#FFFFFF] border-b border-[#C9D8C7] text-xs font-bold uppercase text-[#204B37]">
                <tr>
                  <th className="px-5 py-3">Feature</th>
                  <th className="px-5 py-3 text-[#204B37]">PMFBY (Yield-Based)</th>
                  <th className="px-5 py-3 text-[#204B37]">RWBCIS (Weather-Based)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#C9D8C7]/60">
                {SCHEME_COMPARISON_ROWS.map((row) => (
                  <tr key={row.aspect} className="odd:bg-white even:bg-[#FFFFFF] hover:bg-[#FFFFFF]/50">
                    <td className="px-5 py-3 font-semibold text-[#204B37]">{row.aspect}</td>
                    <td className="px-5 py-3 text-[#204B37]">{row.pmfby}</td>
                    <td className="px-5 py-3 text-[#204B37]">{row.rwbcis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Official Reference Links */}
        <section className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'RWBCIS Revised Guidelines (PDF)', url: OFFICIAL_LINKS.rwbcisGuidelinesPdf },
            { label: 'Official Farmer Registration', url: OFFICIAL_LINKS.farmerCorner },
            { label: 'Official WINDS Portal', url: OFFICIAL_LINKS.windsPortal },
            { label: 'Official WINDS Documents', url: OFFICIAL_LINKS.windsDocuments },
          ].map((l) => (
            <a
              key={l.label}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 rounded-sm border border-[#C9D8C7] bg-white px-4 py-3 text-xs font-bold text-[#204B37] hover:border-[#204B37]"
            >
              <span>{l.label}</span>
              <ExternalLink className="w-4 h-4 text-[#204B37] shrink-0" />
            </a>
          ))}
        </section>
      </div>
    </div>
  );
}
