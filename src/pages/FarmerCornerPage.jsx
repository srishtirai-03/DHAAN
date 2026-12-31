import { Link } from 'react-router-dom';
import {
  Sprout,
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
import {
  FarmerPictogram,
  VisualGuideStrip,
  VoiceSpeakButton,
} from '../components/VisualAssist';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function FarmerCornerPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Farmer Corner' }]} />

      <section className="border-b border-[#204B37]/15 bg-[#FFFFFF] text-[#204B37] py-12 sm:py-16">
        <div className="portal-container">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <FarmerPictogram kind="seed" size="sm" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
                Self-Enrollment & Farmer Services
              </p>
            </div>
            <VoiceSpeakButton
              textEn="Farmer Corner. Here you can enroll your farm for crop insurance, calculate your premium, check application status, or report crop loss within 72 hours. Keep Aadhaar, bank passbook, land records, and sowing certificate ready."
              textHi="किसान कॉर्नर। यहां आप फसल बीमा के लिए नया पंजीकरण कर सकते हैं, प्रीमियम जांच सकते हैं, आवेदन की स्थिति देख सकते हैं या 72 घंटे में फसल नुकसान की रिपोर्ट दे सकते हैं। आधार, बैंक पासबुक, जमीन के कागज और बुवाई प्रमाण पत्र तैयार रखें।"
            />
          </div>
          <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight">Farmer Corner</h1>
          <p className="mt-3 max-w-2xl text-base text-[#204B37]/70 leading-relaxed">
            Access official farmer registration, login, premium calculation, application tracking,
            and crop-loss reporting workflows.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={OFFICIAL_LINKS.farmerCorner}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]"
            >
              <span>Guest Farmer Registration</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={OFFICIAL_LINKS.farmerLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-[#204B37] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#204B37] hover:bg-[#FFFFFF]"
            >
              <LogIn className="w-4 h-4" />
              <span>Farmer Login (Official)</span>
            </a>
          </div>
        </div>
      </section>

      <div className="portal-container py-10 space-y-10">
        {/* Visual Picture Guide for Self-Enrollment */}
        <VisualGuideStrip
          title="Quick Visual Guide — 4 Steps to Insure Your Crop"
          speakTextEn="Step 1: Register with mobile and Aadhaar. Step 2: Select your land and crop. Step 3: Upload land and bank photos. Step 4: Pay farmer share and save receipt."
          speakTextHi="चरण 1: मोबाइल और आधार से पंजीकरण करें। चरण 2: खेत और फसल चुनें। चरण 3: जमीन और पासबुक की फोटो अपलोड करें। चरण 4: प्रीमियम भरें और रसीद सुरक्षित रखें।"
          steps={[
            { id: 'fc-1', step: 1, kind: 'seed', label: '1. Register Mobile', sublabel: 'OTP & Aadhaar e-KYC' },
            { id: 'fc-2', step: 2, kind: 'tractor', label: '2. Add Land & Crop', sublabel: 'Village, Khasra & Crop' },
            { id: 'fc-3', step: 3, kind: 'camera', label: '3. Upload Docs', sublabel: 'Passbook & Sowing Proof' },
            { id: 'fc-4', step: 4, kind: 'shield', label: '4. Save Receipt', sublabel: 'Pay Share & Track' },
          ]}
        />

        {/* Direct Farmer Shortcuts */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              kind: 'coins',
              title: 'Premium Calculator',
              desc: 'Compute statutory farmer premium caps or launch the official notified-rate calculator.',
              to: '/premium-calculator',
              cta: 'Open Calculator',
              officialUrl: OFFICIAL_LINKS.premiumCalculator,
              officialLabel: 'Official Calculator',
            },
            {
              kind: 'search',
              title: 'Application Status',
              desc: 'Track crop insurance applications step-by-step on the official Application Search tool.',
              to: '/application-status',
              cta: 'View Tracking Guide',
              officialUrl: OFFICIAL_LINKS.applicationStatus,
              officialLabel: 'Application Search',
            },
            {
              kind: 'raincrop',
              title: 'Report Crop Loss',
              desc: 'Review the 72-hour localized calamity checklist and open the official reporting form.',
              to: '/crop-loss-reporting',
              cta: 'View Reporting Guide',
              officialUrl: OFFICIAL_LINKS.cropLoss,
              officialLabel: 'Report Loss Form',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-sm border border-[#C9D8C7] bg-white p-6 flex flex-col justify-between hover:border-[#204B37] hover:shadow-sm transition-all"
            >
              <div>
                <FarmerPictogram kind={item.kind} size="md" />
                <h2 className="mt-4 text-lg font-bold text-[#204B37]">{item.title}</h2>
                <p className="mt-1.5 text-sm text-[#204B37]/70 leading-relaxed">{item.desc}</p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#C9D8C7]/60 flex items-center justify-between gap-2">
                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#204B37] hover:text-[#204B37]"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={item.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#204B37]/70 hover:text-[#204B37] hover:underline"
                >
                  <span>{item.officialLabel}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </section>

        {/* Step-by-step Self Enrollment */}
        <section className="rounded-sm border border-[#C9D8C7] bg-white p-6 sm:p-7">
          <h2 className="text-2xl font-bold text-[#204B37] mb-5 flex items-center gap-2">
            <Sprout className="w-6 h-6 text-[#204B37]" />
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
              <div key={s.step} className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-4">
                <span className="inline-block rounded bg-[#B8CEB5] px-2 py-0.5 text-[11px] font-bold text-[#204B37]">
                  {s.step}
                </span>
                <h3 className="mt-2.5 text-sm font-bold text-[#204B37]">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#204B37]/70">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Required Documents Checklist + Channels */}
        <section id="channels" className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-sm border border-[#C9D8C7] bg-white p-6">
            <h2 className="font-serif-editorial text-2xl font-normal text-[#204B37] mb-4 flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-[#204B37]" />
              Required Enrollment Documents
            </h2>
            <ul className="space-y-2.5 text-sm text-[#204B37]">
              {[
                'Aadhaar Card / approved identity verification (for e-KYC)',
                'Bank account passbook front page (matching farmer name)',
                'Land ownership record (RoR / Khatauni / Khasra) or valid tenancy agreement',
                'Sowing declaration / certificate for notified crop and season',
                'Active mobile number for OTP verification & SMS claim alerts',
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#204B37] shrink-0 mt-1" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-[#204B37]/70">
              Exact document requirements may vary across participating States and UTs.
            </p>
          </div>

          <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-6">
            <h2 className="font-serif-editorial text-2xl font-normal text-[#204B37] mb-4">Authorized Enrollment Channels</h2>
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
                  <div key={ch.title} className="flex items-start gap-3 rounded-sm border border-[#C9D8C7] bg-white p-3.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#FFFFFF] text-[#204B37] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#204B37]">{ch.title}</h3>
                      <p className="mt-0.5 text-xs text-[#204B37]/70 leading-relaxed">{ch.desc}</p>
                      {ch.url && (
                        <a
                          href={ch.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#204B37] hover:underline"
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
