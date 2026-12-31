import { Landmark } from 'lucide-react';

export function GovLogoPlaceholder({ compact = false }) {
  return (
    <div
      className={`flex items-center justify-center rounded-sm border border-[#204B37]/20 bg-[#FFFFFF] text-[#204B37] shrink-0 ${
        compact ? 'w-9 h-9' : 'w-11 h-11 sm:w-12 sm:h-12'
      }`}
      aria-label="Government of India"
    >
      <Landmark className={compact ? 'w-4 h-4' : 'w-5 h-5'} strokeWidth={1.35} />
    </div>
  );
}

/**
 * Custom DHAAN brand mark combining a refined thin-line agricultural grain
 * silhouette with connected analytics nodes in the Lowfield editorial palette.
 */
export function DhaanLogo({ compact = false }) {
  return (
    <div
      className={`flex items-center justify-center rounded-sm bg-[#204B37] border border-[#204B37] shrink-0 ${
        compact ? 'w-9 h-9' : 'w-11 h-11 sm:w-12 sm:h-12'
      }`}
      aria-label="DHAAN – Data-driven Holistic Agricultural Analytics Network"
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className={compact ? 'w-6 h-6' : 'w-7 h-7 sm:w-8 sm:h-8'}
        aria-hidden="true"
      >
        <path
          d="M20 6C12.5 10 8.8 19 11.5 29C15.2 31.4 19.5 32 20 32C20.5 32 24.8 31.4 28.5 29C31.2 19 27.5 10 20 6Z"
          fill="#204B37"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M20 10.5V32.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M14.5 22L20 14.5L25.5 22"
          stroke="#B8CEB5"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="14.5" r="1.9" fill="#FFFFFF" stroke="#204B37" strokeWidth="0.7" />
        <circle cx="14.5" cy="22" r="1.6" fill="#B8CEB5" stroke="#204B37" strokeWidth="0.7" />
        <circle cx="25.5" cy="22" r="1.6" fill="#B8CEB5" stroke="#204B37" strokeWidth="0.7" />
        <circle cx="20" cy="26.5" r="1.5" fill="#FFFFFF" stroke="#204B37" strokeWidth="0.7" />
      </svg>
    </div>
  );
}

export { DhaanLogo as PmfbyLogoPlaceholder };
