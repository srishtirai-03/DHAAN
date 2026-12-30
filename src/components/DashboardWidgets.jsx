import {
  Users,
  ShieldCheck,
  IndianRupee,
  Landmark,
  BarChart3,
  ExternalLink,
} from 'lucide-react';
import { VERIFIED_NATIONAL_STATS } from '../data/dashboardData';
import { OFFICIAL_LINKS } from '../data/officialLinks';

const STAT_ICONS = {
  'applications-insured': Users,
  'claims-paid-apps': ShieldCheck,
  'claims-disbursed': IndianRupee,
  'budget-2026-27': Landmark,
};

export function DashboardStatCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {VERIFIED_NATIONAL_STATS.map((card) => {
        const Icon = STAT_ICONS[card.id] || BarChart3;
        return (
          <div
            key={card.id}
            className="rounded-xl border border-[#C8D3A8] bg-white p-5 shadow-xs hover:shadow-sm transition-shadow"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#4D6648]">
                  {card.label}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-[#24451F] tabular-nums">
                  {card.value}
                </p>
              </div>
              <div className="rounded-lg bg-[#F5E9B5] p-2.5 text-[#4F7F2B] shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
            </div>
            <p className="mt-2 text-xs text-[#4D6648]">{card.period}</p>
            <p className="mt-0.5 text-[11px] font-medium text-[#4F7F2B]">Source: {card.source}</p>
          </div>
        );
      })}
    </div>
  );
}

export function LiveDataUnavailablePanel({ title, description, linkUrl, linkLabel }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#A9B77B] bg-[#FFF8E5] px-6 py-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5E9B5] text-[#4F7F2B]">
        <BarChart3 className="w-5 h-5" aria-hidden="true" />
      </div>
      <h3 className="mt-3 text-base font-bold text-[#24451F]">{title}</h3>
      <p className="mt-1.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#4D6648]">
        {description ||
          'Data currently unavailable via public API on this frontend. View verified, live statistics directly on the official PMFBY portal.'}
      </p>
      <a
        href={linkUrl || OFFICIAL_LINKS.dashboard}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#4F7F2B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3E6621] transition-colors"
      >
        <span>{linkLabel || 'Open Official Live Dashboard'}</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}
