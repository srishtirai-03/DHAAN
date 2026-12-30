import {
  Phone,
  MessageCircle,
  ExternalLink,
  Headset,
  Mail,
  AlertCircle,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function ContactSupportPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Contact & Grievance Support' }]} />

      <section className="border-b border-[#A9B77B] bg-[#E9EFDA] text-[#24451F] py-10">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4F7F2B]">
              Krishi Rakshak Portal & Helpline (KRPH)
            </p>
            <h1 className="mt-1 text-3xl sm:text-4xl font-bold">
              Contact & Grievance Support
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#3D5938]">
              Reach official farmer support channels directly via toll-free helpline 14447,
              WhatsApp Chatbot, KRPH portal, or the official Contact directory.
            </p>
          </div>
          <a
            href={OFFICIAL_LINKS.krph}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#8DBB55] px-4 py-2.5 text-sm font-bold text-[#24451F] hover:bg-[#7AA845] shrink-0"
          >
            <span>Open Official KRPH Portal</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      <div className="portal-container py-10 space-y-8">
        {/* Helpline Highlight Cards */}
        <section id="helpline" className="scroll-mt-32 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl border border-[#4F7F2B]/40 bg-[#F5E9B5] p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#E9EFDA] text-[#4F7F2B]">
              <Phone className="w-5 h-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#24451F]">Krishi Rakshak Helpline</h2>
            <a
              href={`tel:${OFFICIAL_LINKS.helplineNumber}`}
              className="mt-1 block text-3xl font-bold text-[#4F7F2B] hover:underline tabular-nums"
            >
              14447
            </a>
            <p className="mt-2 text-xs text-[#4D6648] leading-relaxed">
              National toll-free helpline for crop insurance inquiries, 72-hour crop-loss
              intimations, and official grievance registration.
            </p>
          </div>

          <div className="rounded-xl border border-[#C8D3A8] bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5E9B5] text-[#4F7F2B]">
              <MessageCircle className="w-5 h-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#24451F]">WhatsApp Support Chatbot</h2>
            <p className="mt-1 text-xl font-bold text-[#24451F] tabular-nums">
              +91 {OFFICIAL_LINKS.whatsappNumber}
            </p>
            <p className="mt-2 text-xs text-[#4D6648] leading-relaxed">
              Official automated messaging channel for policy lookup guidance, application status
              help, and grievance support.
            </p>
            <a
              href={OFFICIAL_LINKS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#4F7F2B] hover:underline"
            >
              <span>Open Official WhatsApp Bot</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-xl border border-[#C8D3A8] bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F5E9B5] text-[#4F7F2B]">
              <Mail className="w-5 h-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#24451F]">Official Contact Page</h2>
            <p className="mt-1 text-sm font-bold text-[#24451F]">pmfby.gov.in/contact</p>
            <p className="mt-2 text-xs text-[#4D6648] leading-relaxed">
              Access official Ministry of Agriculture & Farmers Welfare office contacts, nodal
              officers, and portal helpdesk details.
            </p>
            <a
              href={OFFICIAL_LINKS.contact}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#4F7F2B] hover:underline"
            >
              <span>Open Official Contact Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* Official Grievance & Escalation Links */}
        <section id="grievance" className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#24451F] flex items-center gap-2 border-b border-[#F5E9B5] pb-3">
              <Headset className="w-5 h-5 text-[#4F7F2B]" />
              Official Grievance & Issue Portals
            </h2>
            <div className="space-y-3">
              {[
                {
                  title: 'Krishi Rakshak Portal & Helpline (KRPH)',
                  url: OFFICIAL_LINKS.krph,
                  desc: 'Primary official platform for registering and tracking farmer complaints.',
                  icon: Headset,
                },
                {
                  title: 'Report a Technical / Portal Issue',
                  url: OFFICIAL_LINKS.reportIssue,
                  desc: 'Official PMFBY issue reporting page for portal or application errors.',
                  icon: AlertCircle,
                },
                {
                  title: 'AI Support Assistant (Web Bot)',
                  url: OFFICIAL_LINKS.webAiBot,
                  desc: 'Official automated web chat assistant hosted on pmfby.gov.in/webaibot/.',
                  icon: MessageCircle,
                },
                {
                  title: 'Official Help Centre',
                  url: OFFICIAL_LINKS.help,
                  desc: 'General support guidance and self-service links on pmfby.gov.in/help.',
                  icon: Mail,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.title}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start justify-between gap-3 rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-4 hover:border-[#4F7F2B] hover:bg-[#F5E9B5] transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <Icon className="w-5 h-5 text-[#4F7F2B] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-[#24451F]">{item.title}</h3>
                        <p className="mt-0.5 text-xs text-[#4D6648]">{item.desc}</p>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#4F7F2B] shrink-0 mt-0.5" />
                  </a>
                );
              })}
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#24451F]">Grievance Escalation Levels</h2>
            <ol className="space-y-3 text-sm text-[#24451F]">
              {[
                {
                  step: 'Level 1',
                  title: 'Bank Branch / CSC / Insurer Desk',
                  text: 'First contact your enrolling bank branch or assigned insurance company customer desk with your policy receipt.',
                },
                {
                  step: 'Level 2',
                  title: 'Krishi Rakshak Helpline (14447)',
                  text: 'Register an official complaint ticket via 14447 or the official KRPH portal (pmfby.gov.in/krph/).',
                },
                {
                  step: 'Level 3',
                  title: 'District & State Grievance Committees',
                  text: 'Unresolved matters escalate to the District Level Grievance Redressal Committee (DGRC) and State Level Committee (SGRC).',
                },
              ].map((l) => (
                <li key={l.step} className="rounded-lg border border-[#C8D3A8] bg-[#FFF8E5] p-3.5">
                  <span className="text-[11px] font-bold uppercase text-[#4F7F2B]">{l.step}</span>
                  <h3 className="text-sm font-bold text-[#24451F]">{l.title}</h3>
                  <p className="mt-1 text-xs text-[#4D6648] leading-relaxed">{l.text}</p>
                </li>
              ))}
            </ol>
          </aside>
        </section>
      </div>
    </div>
  );
}
