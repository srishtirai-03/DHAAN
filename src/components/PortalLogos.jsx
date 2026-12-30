import { Landmark } from 'lucide-react';

export function GovLogoPlaceholder({ compact = false }) {
  return (
    <div
      className={`flex items-center justify-center rounded-md border border-[#A9B77B] bg-[#F5E9B5] text-[#24451F] shrink-0 ${
        compact ? 'w-9 h-9' : 'w-11 h-11 sm:w-12 sm:h-12'
      }`}
      aria-label="Government of India"
    >
      <Landmark className={compact ? 'w-5 h-5' : 'w-6 h-6'} strokeWidth={1.75} />
    </div>
  );
}

/**
 * Custom DHAAN brand mark combining an agricultural leaf/grain silhouette
 * with connected analytics/network nodes in Vibrant Botanical Green,
 * Deep Forest Green, Fresh Leaf Green, and Pale Butter Yellow.
 */
export function DhaanLogo({ compact = false }) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl bg-[#E9EFDA] border-2 border-[#8DBB55] shadow-xs shrink-0 ${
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
          d="M20 6C12 10 8 19 11 29C15 31.5 19.5 32 20 32C20.5 32 25 31.5 29 29C32 19 28 10 20 6Z"
          fill="#8DBB55"
          fillOpacity="0.88"
          stroke="#24451F"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M20 10V33" stroke="#24451F" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M14.5 22L20 14.5L25.5 22"
          stroke="#FFF8E5"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="14.5" r="2.2" fill="#F5E9B5" stroke="#24451F" strokeWidth="0.9" />
        <circle cx="14.5" cy="22" r="1.9" fill="#FFFFFF" stroke="#24451F" strokeWidth="0.9" />
        <circle cx="25.5" cy="22" r="1.9" fill="#FFFFFF" stroke="#24451F" strokeWidth="0.9" />
        <circle cx="20" cy="26.5" r="1.8" fill="#4F7F2B" stroke="#FFFFFF" strokeWidth="1" />
      </svg>
    </div>
  );
}

export { DhaanLogo as PmfbyLogoPlaceholder };
