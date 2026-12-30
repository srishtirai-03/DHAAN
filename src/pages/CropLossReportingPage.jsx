import {
  CloudRain,
  Clock,
  Phone,
  Camera,
  ExternalLink,
  Smartphone,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function CropLossReportingPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Farmer Corner', to: '/farmer-corner' }, { label: 'Crop Loss Reporting' }]} />

      <section className="border-b border-[#A9B77B] bg-[#E9EFDA] text-[#24451F] py-10">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
              Localized Perils & Post-Harvest Reporting
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold">Crop Loss Reporting</h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#3D5938]">
              Report hailstorm, inundation, landslide, cloudburst, natural fire, or post-harvest
              crop damage within 72 hours through official PMFBY channels.
            </p>
          </div>
          <a
            href={OFFICIAL_LINKS.cropLoss}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#8DBB55] px-5 py-2.5 text-sm font-bold text-[#24451F] hover:bg-[#7AA845] shrink-0"
          >
            <span>Open Official Report Form</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <div className="portal-container py-10 space-y-8">
        {/* Key Deadlines & Readiness */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[#C8D3A8] bg-white p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5E9B5] text-[#4F7F2B]">
              <Clock className="w-5 h-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-[#24451F]">72-Hour Reporting Window</h2>
            <p className="mt-1.5 text-xs text-[#4D6648] leading-relaxed">
              For localized calamities (hailstorm, landslide, inundation, cloudburst, natural fire)
              and post-harvest losses, report damage within 72 hours of the incident.
            </p>
          </div>
          <div className="rounded-xl border border-[#C8D3A8] bg-white p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5E9B5] text-[#4F7F2B]">
              <Phone className="w-5 h-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-[#24451F]">Toll-Free Helpline: 14447</h2>
            <p className="mt-1.5 text-xs text-[#4D6648] leading-relaxed">
              Register crop-loss intimation directly via the Krishi Rakshak Portal & Helpline
              (14447) and retain your official docket reference number.
            </p>
          </div>
          <div className="rounded-xl border border-[#C8D3A8] bg-white p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5E9B5] text-[#4F7F2B]">
              <Camera className="w-5 h-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-[#24451F]">Field Evidence Readiness</h2>
            <p className="mt-1.5 text-xs text-[#4D6648] leading-relaxed">
              Keep your policy/receipt ID, date of loss, affected Khasra/survey number, and clear
              geo-tagged photographs ready when submitting.
            </p>
          </div>
        </section>

        {/* Official Channels Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#24451F] flex items-center gap-2">
              <CloudRain className="w-5 h-5 text-[#4F7F2B]" />
              Official Reporting Destinations
            </h2>
            <div className="space-y-3">
              <a
                href={OFFICIAL_LINKS.cropLoss}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-4 hover:border-[#4F7F2B] hover:bg-[#F5E9B5] transition-colors"
              >
                <div>
                  <h3 className="text-sm font-bold text-[#24451F]">PMFBY Crop Loss Reporting Portal</h3>
                  <p className="text-xs text-[#4D6648] mt-0.5">pmfby.gov.in/claim/reportCropLoss</p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#4F7F2B] shrink-0" />
              </a>

              <a
                href={OFFICIAL_LINKS.farmerApp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-4 hover:border-[#4F7F2B] hover:bg-[#F5E9B5] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-[#4F7F2B] shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-[#24451F]">Crop Insurance Mobile App</h3>
                    <p className="text-xs text-[#4D6648] mt-0.5">Upload field damage photos directly from Android</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#4F7F2B] shrink-0" />
              </a>

              <a
                href={OFFICIAL_LINKS.krph}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-4 hover:border-[#4F7F2B] hover:bg-[#F5E9B5] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#4F7F2B] shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-[#24451F]">Krishi Rakshak Portal & Helpline (14447)</h3>
                    <p className="text-xs text-[#4D6648] mt-0.5">pmfby.gov.in/krph/</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#4F7F2B] shrink-0" />
              </a>

              <a
                href={OFFICIAL_LINKS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-4 hover:border-[#4F7F2B] hover:bg-[#F5E9B5] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-[#4F7F2B] shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-[#24451F]">WhatsApp Support Chatbot</h3>
                    <p className="text-xs text-[#4D6648] mt-0.5">+91 {OFFICIAL_LINKS.whatsappNumber}</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#4F7F2B] shrink-0" />
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-[#C8D3A8] bg-[#F5E9B5] p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#24451F]">Information Needed Before Reporting</h2>
            <ul className="space-y-3 text-sm text-[#24451F]">
              {[
                'Active Policy or Application Receipt Number',
                'Type of calamity (Hailstorm, Inundation, Landslide, Cloudburst, Fire, or Post-Harvest Rain)',
                'Exact date of incident and approximate affected crop area',
                'Clear photographs showing crop damage (uploaded via official Crop Insurance App)',
                'Survey / Khasra number, village, district, and bank-linked mobile number',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#4F7F2B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#4D6648] pt-2 border-t border-[#C8D3A8]">
              Farmers may also submit written intimation directly to their enrolling bank branch or
              district agriculture officer within 72 hours.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
