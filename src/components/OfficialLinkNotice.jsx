import { ExternalLink, Info } from 'lucide-react';

export function ExternalGovLink({ href, children, className = '', showBadge = false }) {
  if (!href) {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm text-[#6F9272]">
        {children} (Official link currently unavailable)
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 ${className}`}
    >
      <span>{children}</span>
      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span className="sr-only"> (opens official external website in a new tab)</span>
      {showBadge && (
        <span className="ml-1 rounded-sm bg-[#FFFFFF] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#204B37] border border-[#C9D8C7]">
          Official
        </span>
      )}
    </a>
  );
}

export function OfficialSourceNotice({ message }) {
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF] px-4 py-3 text-sm text-[#204B37]"
    >
      <Info className="w-4 h-4 text-[#204B37] shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
      <div className="leading-relaxed">
        {message || (
          <>
            For live authenticated services—including farmer enrollment, policy issuance, receipt
            lookup, and crop-loss submissions—use the direct links on each card to open the
            corresponding official PMFBY destination in a new tab.
          </>
        )}
      </div>
    </div>
  );
}
