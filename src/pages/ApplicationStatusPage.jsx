import {
  FileSearch,
  ExternalLink,
  Phone,
  CheckCircle2,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function ApplicationStatusPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Farmer Corner', to: '/farmer-corner' }, { label: 'Application Status' }]} />

      <section className="border-b border-[#A9B77B] bg-[#E9EFDA] text-[#24451F] py-10">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
              Official Application Verification
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold">Application Status</h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#3D5938]">
              Track your real crop insurance application status securely using your receipt number
              on the official PMFBY Application Search tool.
            </p>
          </div>
          <a
            href={OFFICIAL_LINKS.applicationStatus}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#8DBB55] px-5 py-2.5 text-sm font-bold text-[#24451F] hover:bg-[#7AA845] shrink-0"
          >
            <span>Open Application Search</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <div className="portal-container py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#24451F] flex items-center gap-2">
              <FileSearch className="w-5 h-5 text-[#4F7F2B]" />
              How to Track Your Official Application Status
            </h2>
            <ol className="space-y-3 text-sm text-[#24451F]">
              {[
                {
                  title: '1. Keep your Receipt Number ready',
                  desc: 'Locate the Application / Policy Receipt Number issued by your bank, CSC kiosk, AIDE agent, or online registration confirmation.',
                },
                {
                  title: '2. Open the Official PMFBY Application Search',
                  desc: 'Click the button below to go directly to pmfby.gov.in/applicationSearch in a new browser tab.',
                },
                {
                  title: '3. Enter Receipt ID & Security Captcha',
                  desc: 'Complete the captcha verification on the official portal to view live policy approval, insurer acceptance, and claim disbursement stages.',
                },
              ].map((step) => (
                <li key={step.title} className="rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-4">
                  <h3 className="font-bold text-[#24451F]">{step.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#4D6648]">{step.desc}</p>
                </li>
              ))}
            </ol>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.applicationStatus}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#4F7F2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3E6621]"
              >
                <span>Check Live Status on pmfby.gov.in</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={OFFICIAL_LINKS.farmerLogin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#4F7F2B] px-5 py-2.5 text-sm font-semibold text-[#4F7F2B] hover:bg-[#F5E9B5]"
              >
                <span>Farmer Login Portal</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-[#C8D3A8] bg-white p-6">
            <h2 className="text-lg font-bold text-[#24451F] mb-3 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#4F7F2B]" />
              Standard Verification Stages
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#24451F]">
              {[
                'Application Submitted (Receipt Generated)',
                'Bank / CSC Branch Verification',
                'Insurance Company Scrutiny & Acceptance',
                'Policy Approved / Claim Processing Status',
              ].map((st) => (
                <li key={st} className="flex items-start gap-2 rounded-lg bg-[#F5E9B5] p-3">
                  <CheckCircle2 className="w-4 h-4 text-[#4F7F2B] shrink-0 mt-0.5" />
                  <span className="font-medium text-[#24451F]">{st}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-[#C8D3A8] bg-[#F5E9B5] p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-[#24451F]">
              <Smartphone className="w-5 h-5 text-[#4F7F2B]" />
              <h2 className="text-base font-bold">Track via Mobile App</h2>
            </div>
            <p className="text-sm text-[#24451F] leading-relaxed">
              Use the official <strong>Crop Insurance App</strong> on Android to check your policy
              status, download digital policy copies, and receive updates directly on your phone.
            </p>
            <a
              href={OFFICIAL_LINKS.farmerApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4F7F2B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3E6621]"
            >
              <span>Download Crop Insurance App</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#24451F]">
              <Phone className="w-5 h-5 text-[#4F7F2B]" />
              <h2 className="text-base font-bold">Assistance via Helpline</h2>
            </div>
            <p className="text-sm text-[#4D6648]">
              Unable to locate your application receipt number? Call the national toll-free Krishi
              Rakshak Helpline:
            </p>
            <a
              href={`tel:${OFFICIAL_LINKS.helplineNumber}`}
              className="block text-2xl font-bold text-[#4F7F2B] hover:underline"
            >
              14447
            </a>
            <a
              href={OFFICIAL_LINKS.krph}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F7F2B] hover:underline"
            >
              <span>Open Official KRPH Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
