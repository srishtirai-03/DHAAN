import {
  Building2,
  Landmark,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { BANK_PARTNER_TYPES } from '../data/announcements';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function InsuranceDirectoryPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Insurance Company Directory' }]} />

      <section className="border-b border-[#A9B77B] bg-[#E9EFDA] text-[#24451F] py-10">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
              Enrollment Partners & Official Directories
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold">
              Insurance Company & Bank Partner Directory
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#3D5938]">
              District-wise empanelled insurers and bank branches are assigned per state and season.
              Access the live official directories directly on pmfby.gov.in below.
            </p>
          </div>
          <a
            href={OFFICIAL_LINKS.insuranceCompanies}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#8DBB55] px-4 py-2.5 text-sm font-bold text-[#24451F] hover:bg-[#7AA845] shrink-0"
          >
            <span>Open Official Insurer Directory</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <div className="portal-container py-10 space-y-10">
        {/* Direct Official Directory Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[#C8D3A8] bg-white p-6 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F5E9B5] text-[#4F7F2B]">
                <Building2 className="w-6 h-6" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#24451F]">
                Insurance Company & Broker Directory
              </h2>
              <p className="mt-2 text-sm text-[#4D6648] leading-relaxed">
                Look up current empanelled public and private general insurance companies, regional
                offices, district cluster assignments, and verified customer helpline contacts.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.insuranceCompanies}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#4F7F2B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3E6621]"
              >
                <span>Open Official Insurer Directory</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={OFFICIAL_LINKS.pdfInsuranceCompanyManual}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] px-4 py-2.5 text-sm font-semibold text-[#24451F] hover:bg-[#F5E9B5]"
              >
                <BookOpen className="w-4 h-4" />
                <span>Insurer Manual (PDF)</span>
              </a>
            </div>
          </div>

          <div id="banks" className="scroll-mt-32 rounded-xl border border-[#C8D3A8] bg-white p-6 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F5E9B5] text-[#4F7F2B]">
                <Landmark className="w-6 h-6" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#24451F]">
                Official Bank Branch Directory
              </h2>
              <p className="mt-2 text-sm text-[#4D6648] leading-relaxed">
                Search commercial banks, Regional Rural Banks (RRBs), cooperative banks, and branch
                IFSC codes registered on the National Crop Insurance Portal.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.bankDirectory}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#4F7F2B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3E6621]"
              >
                <span>Open Official Bank Directory</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={OFFICIAL_LINKS.pdfCommercialBankManual}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] px-4 py-2.5 text-sm font-semibold text-[#24451F] hover:bg-[#F5E9B5]"
              >
                <BookOpen className="w-4 h-4" />
                <span>Bank User Manual (PDF)</span>
              </a>
            </div>
          </div>
        </section>

        {/* Banking & Enrollment Partner Categories */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[#24451F]">
            Institutional Enrollment Partner Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BANK_PARTNER_TYPES.map((bank) => (
              <div key={bank.category} className="rounded-xl border border-[#C8D3A8] bg-[#F5E9B5] p-5">
                <h3 className="text-base font-bold text-[#24451F]">{bank.category}</h3>
                <p className="mt-1.5 text-sm text-[#24451F] leading-relaxed">{bank.role}</p>
                <p className="mt-2.5 text-xs font-semibold text-[#4F7F2B]">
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
