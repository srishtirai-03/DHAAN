import { Link } from 'react-router-dom';
import {
  Sprout,
  Calculator,
  FileSearch,
  CloudRain,
  FileCheck2,
  ExternalLink,
  Landmark,
  Store,
  Smartphone,
  ArrowRight,
  CheckCircle2,
  LogIn,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function FarmerCornerPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Farmer Corner' }]} />

      <section className="border-b border-[#A9B77B] bg-[#E9EFDA] text-[#24451F] py-10 sm:py-12">
        <div className="portal-container">
          <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
            Self-Enrollment & Farmer Services
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold">Farmer Corner</h1>
          <p className="mt-3 max-w-2xl text-base text-[#3D5938] leading-relaxed">
            Access official farmer registration, login, premium calculation, application tracking,
            and crop-loss reporting workflows.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={OFFICIAL_LINKS.farmerCorner}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#8DBB55] px-5 py-2.5 text-sm font-bold text-[#24451F] hover:bg-[#7AA845]"
            >
              <span>Guest Farmer Registration</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={OFFICIAL_LINKS.farmerLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/75 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white hover:text-[#24451F]"
            >
              <LogIn className="w-4 h-4" />
              <span>Farmer Login (Official)</span>
            </a>
          </div>
        </div>
      </section>

      <div className="portal-container py-10 space-y-10">
        {/* Direct Farmer Shortcuts */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Calculator,
              title: 'Premium Calculator',
              desc: 'Compute statutory farmer premium caps or launch the official notified-rate calculator.',
              to: '/premium-calculator',
              cta: 'Open Calculator',
              officialUrl: OFFICIAL_LINKS.premiumCalculator,
              officialLabel: 'Official Calculator',
            },
            {
              icon: FileSearch,
              title: 'Application Status',
              desc: 'Track crop insurance applications step-by-step on the official Application Search tool.',
              to: '/application-status',
              cta: 'View Tracking Guide',
              officialUrl: OFFICIAL_LINKS.applicationStatus,
              officialLabel: 'Application Search',
            },
            {
              icon: CloudRain,
              title: 'Report Crop Loss',
              desc: 'Review the 72-hour localized calamity checklist and open the official reporting form.',
              to: '/crop-loss-reporting',
              cta: 'View Reporting Guide',
              officialUrl: OFFICIAL_LINKS.cropLoss,
              officialLabel: 'Report Loss Form',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#C8D3A8] bg-white p-6 flex flex-col justify-between hover:border-[#4F7F2B] hover:shadow-sm transition-all"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5E9B5] text-[#4F7F2B]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-[#24451F]">{item.title}</h2>
                  <p className="mt-1.5 text-sm text-[#4D6648] leading-relaxed">{item.desc}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#F5E9B5] flex items-center justify-between gap-2">
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F7F2B] hover:text-[#24451F]"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#4D6648] hover:text-[#4F7F2B] hover:underline"
                  >
                    <span>{item.officialLabel}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </section>

        {/* Step-by-step Self Enrollment */}
        <section className="rounded-xl border border-[#C8D3A8] bg-white p-6 sm:p-7">
          <h2 className="text-2xl font-bold text-[#24451F] mb-5 flex items-center gap-2">
            <Sprout className="w-6 h-6 text-[#4F7F2B]" />
            Step-by-Step Self-Enrollment Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: 'Step 1',
                title: 'Register on Official Portal',
                text: 'Open Guest Farmer Registration using your active mobile number, OTP verification, and Aadhaar e-KYC.',
              },
              {
                step: 'Step 2',
                title: 'Enter Land & Crop Details',
                text: 'Select state, district, village, notified crop, season, insured area, and verify land record details.',
              },
              {
                step: 'Step 3',
                title: 'Upload Required Documents',
                text: 'Attach sowing certificate, land ownership/lease copy, bank passbook details, and identity proof.',
              },
              {
                step: 'Step 4',
                title: 'Pay Premium & Save Receipt',
                text: 'Pay the capped farmer share online and save your application receipt number for status tracking.',
              },
            ].map((s) => (
              <div key={s.step} className="rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-4">
                <span className="inline-block rounded bg-[#8DBB55] px-2 py-0.5 text-[11px] font-bold text-[#24451F]">
                  {s.step}
                </span>
                <h3 className="mt-2.5 text-sm font-bold text-[#24451F]">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4D6648]">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Required Documents Checklist + Channels */}
        <section id="channels" className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[#C8D3A8] bg-white p-6">
            <h2 className="text-xl font-bold text-[#24451F] mb-4 flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-[#4F7F2B]" />
              Required Enrollment Documents
            </h2>
            <ul className="space-y-2.5 text-sm text-[#24451F]">
              {[
                'Aadhaar Card / approved identity verification (for e-KYC)',
                'Bank account passbook front page (matching farmer name)',
                'Land ownership record (RoR / Khatauni / Khasra) or valid tenancy agreement',
                'Sowing declaration / certificate for notified crop and season',
                'Active mobile number for OTP verification & SMS claim alerts',
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#4F7F2B] shrink-0 mt-1" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#4D6648]">
              Exact document requirements may vary across participating States and UTs.
            </p>
          </div>

          <div className="rounded-xl border border-[#C8D3A8] bg-[#F5E9B5] p-6">
            <h2 className="text-xl font-bold text-[#24451F] mb-4">Authorized Enrollment Channels</h2>
            <div className="space-y-3">
              {[
                {
                  icon: Smartphone,
                  title: 'Official Crop Insurance App & Registration Portal',
                  desc: 'Direct self-enrollment via pmfby.gov.in/farmerRegistrationForm or the official Android app.',
                  url: OFFICIAL_LINKS.farmerApp,
                },
                {
                  icon: Store,
                  title: 'Common Service Centres (CSCs)',
                  desc: 'Assisted village-level enrollment kiosks and Digital Seva Kendras for non-loanee farmers.',
                },
                {
                  icon: Landmark,
                  title: 'Banks, Cooperatives & AIDE Agents',
                  desc: 'Commercial banks, RRBs, PACS, and authorized field intermediaries using the AIDE App.',
                  url: OFFICIAL_LINKS.aideApp,
                },
              ].map((ch) => {
                const Icon = ch.icon;
                return (
                  <div key={ch.title} className="flex items-start gap-3 rounded-lg border border-[#C8D3A8] bg-white p-3.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#F5E9B5] text-[#4F7F2B] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#24451F]">{ch.title}</h3>
                      <p className="mt-0.5 text-xs text-[#4D6648] leading-relaxed">{ch.desc}</p>
                      {ch.url && (
                        <a
                          href={ch.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#4F7F2B] hover:underline"
                        >
                          <span>Open Official App</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
