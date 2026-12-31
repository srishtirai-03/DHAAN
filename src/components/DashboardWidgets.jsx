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
import { VelocityTiltCard } from './MotionPrimitives';

const STAT_ICONS = {
  'applications-insured': Users,
  'claims-paid-apps': ShieldCheck,
  'claims-disbursed': IndianRupee,
  'budget-2026-27': Landmark,
};

export function DashboardStatCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#204B37]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#204B37]/12 bg-[#FFFFFF]">
      {VERIFIED_NATIONAL_STATS.map((card) => {
        const Icon = STAT_ICONS[card.id] || BarChart3;
        return (
          <VelocityTiltCard
            key={card.id}
            maxTilt={3}
            className="p-6 transition-colors hover:bg-[#FFFFFF]/60"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6F9272]">
                {card.label}
              </p>
              <Icon className="w-4 h-4 text-[#204B37] shrink-0 opacity-80" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <p className="mt-3 font-serif-editorial text-3xl sm:text-[2.15rem] font-normal tracking-tight text-[#204B37] leading-none tabular-nums">
              {card.value}
            </p>
            <p className="mt-3 text-xs text-[#204B37]/70">{card.period}</p>
            <p className="mt-1 text-[10px] uppercase tracking-wider text-[#204B37]">
              {card.source}
            </p>
          </VelocityTiltCard>
        );
      })}
    </div>
  );
}

export function LiveDataUnavailablePanel({ title, description, linkUrl, linkLabel }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-sm border border-dashed border-[#C9D8C7] bg-[#FFFFFF]/50 px-6 py-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] text-[#204B37]">
        <BarChart3 className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-serif-editorial text-xl font-medium text-[#204B37]">{title}</h3>
      <p className="mt-1.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#204B37]/70">
        {description ||
          'Data currently unavailable via public API on this frontend. View verified, live statistics directly on the official PMFBY portal.'}
      </p>
      <a
        href={linkUrl || OFFICIAL_LINKS.dashboard}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-1.5 rounded-sm bg-[#204B37] px-4 py-2 text-xs font-medium tracking-wide text-[#FFFFFF] hover:bg-[#183829] transition-colors"
      >
        <span>{linkLabel || 'Open Official Live Dashboard'}</span>
        <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
      </a>
    </div>
  );
}
