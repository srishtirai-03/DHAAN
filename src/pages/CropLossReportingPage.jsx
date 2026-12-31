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
import {
  FarmerPictogram,
  VisualGuideStrip,
  VoiceSpeakButton,
} from '../components/VisualAssist';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function CropLossReportingPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Farmer Corner', to: '/farmer-corner' }, { label: 'Crop Loss Reporting' }]} />

      <section className="border-b border-[#204B37]/15 bg-[#FFFFFF] text-[#204B37] py-12 sm:py-16">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <FarmerPictogram kind="raincrop" size="sm" />
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
                Localized Perils & Post-Harvest Reporting
              </p>
            </div>
            <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight">Crop Loss Reporting</h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#204B37]/70">
              Report hailstorm, inundation, landslide, cloudburst, natural fire, or post-harvest
              crop damage within 72 hours through official PMFBY channels.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <VoiceSpeakButton
              textEn="Crop Loss Reporting. If hailstorm, flood, landslide, fire, or unseasonal rain damages your crop, report it within 72 hours. Take clear photos of your damaged field, call toll-free helpline 14447, or submit on the Crop Insurance App."
              textHi="फसल नुकसान की रिपोर्ट। यदि ओलावृष्टि, बाढ़, भूस्खलन, आग या बेमौसम बारिश से फसल खराब हो जाए, तो 72 घंटे के अंदर सूचना दें। खराब फसल की साफ फोटो लें, टोल-फ्री हेल्पलाइन 14447 पर कॉल करें या क्रॉप इंश्योरेंस ऐप पर रिपोर्ट करें।"
            />
            <a
              href={OFFICIAL_LINKS.cropLoss}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#183829] shrink-0"
            >
              <span>Open Official Report Form</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <div className="portal-container py-10 space-y-8">
        {/* 72-Hour Visual Flow Strip */}
        <VisualGuideStrip
          title="72-Hour Crop Loss Reporting Flow"
          speakTextEn="Step 1: Damage happens from rain, hail, or flood. Step 2: Take clear photos of damaged crop. Step 3: Call 14447 or open app within 72 hours. Step 4: Save your complaint ticket number."
          speakTextHi="चरण 1: बारिश, ओला या बाढ़ से नुकसान। चरण 2: खराब फसल की साफ फोटो खींचें। चरण 3: 72 घंटे के अंदर 14447 पर कॉल करें या ऐप खोलें। चरण 4: शिकायत नंबर सुरक्षित रखें।"
          steps={[
            { id: 'cl-1', step: 1, kind: 'raincrop', label: '1. Crop Damaged', sublabel: 'Hail, Flood or Rain' },
            { id: 'cl-2', step: 2, kind: 'camera', label: '2. Take Photo', sublabel: 'Clear Field Pictures' },
            { id: 'cl-3', step: 3, kind: 'phone', label: '3. Report in 72h', sublabel: 'Call 14447 or App' },
            { id: 'cl-4', step: 4, kind: 'search', label: '4. Save Ticket ID', sublabel: 'Track Claim Survey' },
          ]}
        />

        {/* Key Deadlines & Readiness */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-sm border border-[#C9D8C7] bg-white p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#F3E7EA] text-[#792E46]">
              <Clock className="w-5 h-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-[#204B37]">72-Hour Reporting Window</h2>
            <p className="mt-1.5 text-xs text-[#204B37]/70 leading-relaxed">
              For localized calamities (hailstorm, landslide, inundation, cloudburst, natural fire)
              and post-harvest losses, report damage within 72 hours of the incident.
            </p>
          </div>
          <div className="rounded-sm border border-[#C9D8C7] bg-white p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#FFFFFF] text-[#204B37]">
              <Phone className="w-5 h-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-[#204B37]">Toll-Free Helpline: 14447</h2>
            <p className="mt-1.5 text-xs text-[#204B37]/70 leading-relaxed">
              Register crop-loss intimation directly via the Krishi Rakshak Portal & Helpline
              (14447) and retain your official docket reference number.
            </p>
          </div>
          <div className="rounded-sm border border-[#C9D8C7] bg-white p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[#FFFFFF] text-[#204B37]">
              <Camera className="w-5 h-5" />
            </div>
            <h2 className="mt-3 text-base font-bold text-[#204B37]">Field Evidence Readiness</h2>
            <p className="mt-1.5 text-xs text-[#204B37]/70 leading-relaxed">
              Keep your policy/receipt ID, date of loss, affected Khasra/survey number, and clear
              geo-tagged photographs ready when submitting.
            </p>
          </div>
        </section>

        {/* Official Channels Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-sm border border-[#C9D8C7] bg-white p-6 space-y-4">
            <h2 className="font-serif-editorial text-2xl font-normal text-[#204B37] flex items-center gap-2">
              <CloudRain className="w-5 h-5 text-[#204B37]" />
              Official Reporting Destinations
            </h2>
            <div className="space-y-3">
              <a
                href={OFFICIAL_LINKS.cropLoss}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-4 hover:border-[#204B37] hover:bg-[#FFFFFF] transition-colors"
              >
                <div>
                  <h3 className="text-sm font-bold text-[#204B37]">PMFBY Crop Loss Reporting Portal</h3>
                  <p className="text-xs text-[#204B37]/70 mt-0.5">pmfby.gov.in/claim/reportCropLoss</p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#204B37] shrink-0" />
              </a>

              <a
                href={OFFICIAL_LINKS.farmerApp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-4 hover:border-[#204B37] hover:bg-[#FFFFFF] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-[#204B37] shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-[#204B37]">Crop Insurance Mobile App</h3>
                    <p className="text-xs text-[#204B37]/70 mt-0.5">Upload field damage photos directly from Android</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#204B37] shrink-0" />
              </a>

              <a
                href={OFFICIAL_LINKS.krph}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-4 hover:border-[#204B37] hover:bg-[#FFFFFF] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#204B37] shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-[#204B37]">Krishi Rakshak Portal & Helpline (14447)</h3>
                    <p className="text-xs text-[#204B37]/70 mt-0.5">pmfby.gov.in/krph/</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#204B37] shrink-0" />
              </a>

              <a
                href={OFFICIAL_LINKS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-4 hover:border-[#204B37] hover:bg-[#FFFFFF] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-[#204B37] shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-[#204B37]">WhatsApp Support Chatbot</h3>
                    <p className="text-xs text-[#204B37]/70 mt-0.5">+91 {OFFICIAL_LINKS.whatsappNumber}</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#204B37] shrink-0" />
              </a>
            </div>
          </div>

          <div className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-6 space-y-4">
            <h2 className="font-serif-editorial text-2xl font-normal text-[#204B37]">Information Needed Before Reporting</h2>
            <ul className="space-y-3 text-sm text-[#204B37]">
              {[
                'Active Policy or Application Receipt Number',
                'Type of calamity (Hailstorm, Inundation, Landslide, Cloudburst, Fire, or Post-Harvest Rain)',
                'Exact date of incident and approximate affected crop area',
                'Clear photographs showing crop damage (uploaded via official Crop Insurance App)',
                'Survey / Khasra number, village, district, and bank-linked mobile number',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#204B37] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#204B37]/70 pt-2 border-t border-[#C9D8C7]">
              Farmers may also submit written intimation directly to their enrolling bank branch or
              district agriculture officer within 72 hours.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
