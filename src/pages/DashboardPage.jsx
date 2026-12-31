import { useState } from 'react';
import { Download, ExternalLink, Filter } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import {
  DashboardStatCards,
  LiveDataUnavailablePanel,
} from '../components/DashboardWidgets';
import IndiaCoverageMap from '../components/IndiaCoverageMap';
import { GlideTabs } from '../components/MotionPrimitives';
import { VoiceSpeakButton } from '../components/VisualAssist';
import {
  VERIFIED_ANNUAL_ENROLMENT,
  INDIA_STATES_INFO,
  STATE_STATUS_COLORS,
} from '../data/dashboardData';
import { OFFICIAL_LINKS } from '../data/officialLinks';

export default function DashboardPage() {
  const [selectedState, setSelectedState] = useState('All States');
  const [statusFilter, setStatusFilter] = useState('All');
  const [schemeFilter, setSchemeFilter] = useState('Both');
  const [cropFilter, setCropFilter] = useState('All Crops');
  const [seasonFilter, setSeasonFilter] = useState('All Seasons');
  const [yearFilter, setYearFilter] = useState('2026-27');

  const counts = {
    participating: INDIA_STATES_INFO.filter((s) => s.status === 'Participating').length,
    rejoined: INDIA_STATES_INFO.filter((s) => s.status === 'Rejoined').length,
    nonParticipating: INDIA_STATES_INFO.filter((s) => s.status === 'Non-Participating').length,
  };

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Dashboard' }]} />

      <section className="border-b border-[#204B37]/15 bg-[#FFFFFF] text-[#204B37] py-12 sm:py-16">
        <div className="portal-container flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#204B37]">
              Official Verified Metrics & Interactive Map
            </p>
            <h1 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight">
              Agricultural Insurance Dashboard
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#204B37]/70">
              Verified cumulative national figures from the Press Information Bureau (PIB),
              interactive OpenStreetMap participation map of India, and direct links to official
              live dashboards and downloadable reports.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <VoiceSpeakButton
              textEn="Agricultural Insurance Dashboard. View verified national figures from PIB and explore the interactive OpenStreetMap state participation map of India."
              textHi="कृषि बीमा डैशबोर्ड। पीआईबी द्वारा सत्यापित राष्ट्रीय आंकड़े देखें और भारत के राज्य सहभागिता मानचित्र की जानकारी प्राप्त करें।"
            />
            <a
              href={OFFICIAL_LINKS.dashboard}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-[#204B37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183829] shrink-0"
            >
              <span>Open Live Official Dashboard</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <div className="portal-container py-10 space-y-6">
        {/* Scheme & Analytical Filters */}
        <section className="rounded-sm border border-[#C9D8C7] bg-white p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#204B37] flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#204B37]" />
              Dashboard Filters (PMFBY & RWBCIS)
            </h2>
            <span className="text-xs text-[#204B37]/70">Scheme view: <strong>{schemeFilter}</strong></span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#204B37]/70 mb-1">Scheme</label>
              <select value={schemeFilter} onChange={(e) => setSchemeFilter(e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3 py-2 text-sm">
                <option value="Both">All (PMFBY + RWBCIS)</option>
                <option value="PMFBY">PMFBY (Yield-Based)</option>
                <option value="RWBCIS">RWBCIS (Weather-Based)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#204B37]/70 mb-1">Season</label>
              <select value={seasonFilter} onChange={(e) => setSeasonFilter(e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3 py-2 text-sm">
                <option>All Seasons</option><option>Kharif</option><option>Rabi</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#204B37]/70 mb-1">Crop</label>
              <input value={cropFilter === 'All Crops' ? '' : cropFilter} onChange={(e) => setCropFilter(e.target.value || 'All Crops')} placeholder="All Crops" className="w-full rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#204B37]/70 mb-1">Year</label>
              <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} className="w-full rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-3 py-2 text-sm">
                <option>2026-27</option><option>2025-26</option><option>2024-25</option>
              </select>
            </div>
          </div>
        </section>

        {/* Verified National Stat Cards (explicitly separate PMFBY vs RWBCIS) */}
        {schemeFilter === 'RWBCIS' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <LiveDataUnavailablePanel
              title="RWBCIS-Specific National Enrollment, Area & Claims"
              description="Data currently unavailable separately from combined Ministry releases. PMFBY figures are intentionally not copied here. View official weather-based guidelines and WINDS portal resources directly."
              linkUrl={OFFICIAL_LINKS.rwbcisGuidelinesPdf}
              linkLabel="Open RWBCIS Revised Guidelines (PDF)"
            />
            <LiveDataUnavailablePanel
              title="WINDS Weather Stations & Live Coverage Reports"
              description="Access live state-wise reports and WINDS weather station documentation directly on the official National Crop Insurance Portal."
              linkUrl={OFFICIAL_LINKS.windsPortal}
              linkLabel="Open Official WINDS Portal"
            />
          </div>
        ) : (
          <DashboardStatCards />
        )}

        {/* Verified Annual Enrolment Highlight */}
        <section className="rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-5 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          <div className="md:col-span-2">
            <p className="text-xs font-bold uppercase tracking-wide text-[#204B37]">
              Published Annual Highlight • FY {VERIFIED_ANNUAL_ENROLMENT.period}
            </p>
            <h2 className="mt-1 font-serif-editorial text-2xl font-normal text-[#204B37]">
              {VERIFIED_ANNUAL_ENROLMENT.farmersEnrolled} Farmers Enrolled ({VERIFIED_ANNUAL_ENROLMENT.growthPercent})
            </h2>
            <p className="mt-1 text-xs text-[#204B37]">
              Increased from {VERIFIED_ANNUAL_ENROLMENT.previousFarmers} in{' '}
              {VERIFIED_ANNUAL_ENROLMENT.previousPeriod}. Source: {VERIFIED_ANNUAL_ENROLMENT.source}.
            </p>
          </div>
          <div className="rounded-sm border border-[#C9D8C7] bg-white p-3.5 text-center">
            <p className="text-[11px] font-semibold uppercase text-[#204B37]/70">Area Insured (2024–25)</p>
            <p className="mt-1 text-lg font-bold text-[#204B37]">{VERIFIED_ANNUAL_ENROLMENT.approxAreaInsured}</p>
          </div>
          <div className="rounded-sm border border-[#C9D8C7] bg-white p-3.5 text-center">
            <p className="text-[11px] font-semibold uppercase text-[#204B37]/70">Map Status Breakdown</p>
            <p className="mt-1 text-xs font-semibold text-[#204B37]">
              {counts.participating} Active • {counts.rejoined} Rejoined • {counts.nonParticipating} Other
            </p>
          </div>
        </section>

        {/* Interactive Leaflet Map Section */}
        <section id="state-coverage" className="scroll-mt-32 rounded-sm border border-[#C9D8C7] bg-white p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#204B37]">
                Interactive India State & UT Participation Map
              </h2>
              <p className="text-xs text-[#204B37]/70">
                Powered by Leaflet & OpenStreetMap with 36 modern Indian State/UT boundaries. Zoom,
                pan, or click any state to view implementation notes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="w-4 h-4 text-[#204B37]" aria-hidden="true" />
              <GlideTabs
                ariaLabel="Filter map state participation status"
                variant="pills"
                value={statusFilter}
                onChange={setStatusFilter}
                items={['All', 'Participating', 'Rejoined', 'Non-Participating'].map((st) => ({
                  id: st,
                  label: st === 'All' ? 'All States' : STATE_STATUS_COLORS[st]?.label.split(' ')[0],
                }))}
              />
            </div>
          </div>

          <IndiaCoverageMap
            selectedState={selectedState}
            statusFilter={statusFilter}
            schemeFilter={schemeFilter}
            onSelectState={setSelectedState}
          />
          {schemeFilter === 'RWBCIS' && (
            <p className="text-xs text-[#204B37] bg-[#FFFFFF] border border-[#C9D8C7] rounded-sm px-3.5 py-2">
              <strong>Map Accuracy Note:</strong> Gold states indicate PIB-highlighted WINDS /
              weather-based framework progress. District- and crop-level RWBCIS notifications are
              not assumed across an entire state—verify active term sheets on pmfby.gov.in.
            </p>
          )}
        </section>

        {/* Clear Unavailable Notice for Live Granular API Charts */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <LiveDataUnavailablePanel
            title="State, District & Crop-wise Live Charts"
            description="Data currently unavailable directly in this interface because PMFBY does not expose a public open API for district/crop breakdowns. Open the official Graphical Dashboard for live interactive charts."
            linkUrl={OFFICIAL_LINKS.dashboard}
            linkLabel="Open Official Graphical Dashboard"
          />
          <LiveDataUnavailablePanel
            title="Kharif vs Rabi & Multi-Year Season Trends"
            description="Data currently unavailable directly in this interface. View real seasonal comparisons and live statistics on the official PMFBY Statistics Dashboard."
            linkUrl={OFFICIAL_LINKS.statsDashboard}
            linkLabel="Open Official Statistics Dashboard"
          />
        </section>

        {/* Official Downloadable Reports */}
        <section id="reports" className="scroll-mt-32 rounded-sm border border-[#C9D8C7] bg-white overflow-hidden">
          <div className="border-b border-[#C9D8C7] bg-[#FFFFFF] px-5 py-4">
            <h2 className="text-base font-bold text-[#204B37]">
              Official PMFBY Reports & Data Downloads
            </h2>
            <p className="text-xs text-[#204B37]/70">
              Verified direct links to official report pages and downloadable archives hosted on pmfby.gov.in.
            </p>
          </div>
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: 'Enrolment Report Archive',
                type: 'ZIP Download',
                url: OFFICIAL_LINKS.enrolmentReportZip,
                isDownload: true,
              },
              {
                title: 'Parliament Report Archive',
                type: 'ZIP Download',
                url: OFFICIAL_LINKS.parliamentReportZip,
                isDownload: true,
              },
              {
                title: 'State-wise Live Report',
                type: 'Official Web Page',
                url: OFFICIAL_LINKS.stateWiseReport,
              },
              {
                title: 'State-wise Data Portal',
                type: 'Official Web Page',
                url: OFFICIAL_LINKS.stateWiseData,
              },
            ].map((rep) => (
              <a
                key={rep.title}
                href={rep.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] p-4 hover:border-[#204B37] hover:bg-white transition-all"
              >
                <div>
                  <span className="inline-flex rounded bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-semibold text-[#204B37]">
                    {rep.type}
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-[#204B37]">{rep.title}</h3>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#204B37]">
                  {rep.isDownload ? (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Download Official Archive</span>
                    </>
                  ) : (
                    <>
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open Official Report</span>
                    </>
                  )}
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
