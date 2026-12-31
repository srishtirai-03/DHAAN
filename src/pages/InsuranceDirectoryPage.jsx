import {
  Building2,
  Landmark,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { VoiceSpeakButton } from '../components/VisualAssist';
import { BANK_PARTNER_TYPES } from '../data/announcements';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function InsuranceDirectoryPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Insurance Company Directory' }]} />

      <section className="border-b border-[#204B37]/15 bg-[#FFFFFF] text-[#204B37] py-12 sm:py-16">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
              Enrollment Partners & Official Directories
            </p>
            <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight">
              Insurance Company & Bank Partner Directory
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#204B37]/70">
              District-wise empanelled insurers and bank branches are assigned per state and season.
              Access the live official directories directly on pmfby.gov.in below.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <VoiceSpeakButton
              textEn="Insurance Company and Bank Partner Directory. Look up empanelled insurers, regional offices, and partner banks assigned to your district."
              textHi="बीमा कंपनी और बैंक साझेदार निर्देशिका। अपने जिले में नियुक्त बीमा कंपनियों, क्षेत्रीय कार्यालयों और साझेदार बैंकों की जानकारी देखें।"
            />
            <a
              href={OFFICIAL_LINKS.insuranceCompanies}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183829] shrink-0"
            >
              <span>Open Official Insurer Directory</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <div className="portal-container py-10 space-y-10">
        {/* Direct Official Directory Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-sm border border-[#C9D8C7] bg-white p-6 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#FFFFFF] text-[#204B37]">
                <Building2 className="w-6 h-6" />
              </div>
              <h2 className="mt-4 font-serif-editorial text-2xl font-normal text-[#204B37]">
                Insurance Company & Broker Directory
              </h2>
              <p className="mt-2 text-sm text-[#204B37]/70 leading-relaxed">
                Look up current empanelled public and private general insurance companies, regional
                offices, district cluster assignments, and verified customer helpline contacts.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.insuranceCompanies}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]"
              >
                <span>Open Official Insurer Directory</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={OFFICIAL_LINKS.pdfInsuranceCompanyManual}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#204B37] hover:bg-[#FFFFFF]"
              >
                <BookOpen className="w-4 h-4" />
                <span>Insurer Manual (PDF)</span>
              </a>
            </div>
          </div>

          <div id="banks" className="scroll-mt-32 rounded-sm border border-[#C9D8C7] bg-white p-6 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#FFFFFF] text-[#204B37]">
                <Landmark className="w-6 h-6" />
              </div>
              <h2 className="mt-4 font-serif-editorial text-2xl font-normal text-[#204B37]">
                Official Bank Branch Directory
              </h2>
              <p className="mt-2 text-sm text-[#204B37]/70 leading-relaxed">
                Search commercial banks, Regional Rural Banks (RRBs), cooperative banks, and branch
                IFSC codes registered on the National Crop Insurance Portal.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.bankDirectory}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183829]"
              >
                <span>Open Official Bank Directory</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={OFFICIAL_LINKS.pdfCommercialBankManual}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#204B37] hover:bg-[#FFFFFF]"
              >
                <BookOpen className="w-4 h-4" />
                <span>Bank User Manual (PDF)</span>
              </a>
            </div>
          </div>
        </section>

        {/* Banking & Enrollment Partner Categories */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[#204B37]">
            Institutional Enrollment Partner Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BANK_PARTNER_TYPES.map((bank) => (
              <div key={bank.category} className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-5">
                <h3 className="text-base font-bold text-[#204B37]">{bank.category}</h3>
                <p className="mt-1.5 text-sm text-[#204B37] leading-relaxed">{bank.role}</p>
                <p className="mt-2.5 text-xs font-semibold text-[#204B37]">
                  Channel: {bank.channels}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
