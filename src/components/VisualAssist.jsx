import { useEffect, useRef, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import { usePortal } from '../context/PortalContext';

/**
 * VoiceSpeakButton
 * Reads English or Hindi guidance aloud via browser Web Speech API (speechSynthesis).
 * Fails gracefully (returns null) when speechSynthesis is unavailable.
 */
export function VoiceSpeakButton({ textEn, textHi, label, className = '' }) {
  const { language } = usePortal();
  const [speaking, setSpeaking] = useState(false);
  const utteranceRef = useRef(null);

  const supported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  useEffect(() => {
    return () => {
      if (supported && utteranceRef.current) {
        window.speechSynthesis.cancel();
        utteranceRef.current = null;
      }
    };
  }, [supported]);

  useEffect(() => {
    if (speaking && supported) {
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
      setSpeaking(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  if (!supported) return null;

  const isHindi = language === 'hi';
  const spokenText = isHindi ? textHi || textEn : textEn || textHi;
  if (!spokenText) return null;

  const defaultLabel = isHindi ? 'सुनें' : 'Listen';
  const stopLabel = isHindi ? 'रोकें' : 'Stop';
  const idleText = label || defaultLabel;

  const handleToggle = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      utteranceRef.current = null;
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(spokenText);
    utterance.lang = isHindi ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.92;
    utterance.pitch = 1;

    utterance.onstart = () => {
      if (utteranceRef.current === utterance) setSpeaking(true);
    };
    utterance.onend = () => {
      if (utteranceRef.current === utterance) {
        utteranceRef.current = null;
        setSpeaking(false);
      }
    };
    utterance.onerror = () => {
      if (utteranceRef.current === utterance) {
        utteranceRef.current = null;
        setSpeaking(false);
      }
    };

    utteranceRef.current = utterance;
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={speaking}
      aria-label={speaking ? `${stopLabel} — ${idleText}` : idleText}
      className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer select-none ${
        speaking
          ? 'border-[#204B37] bg-[#204B37] text-white'
          : 'border-[#C9D8C7] bg-white text-[#204B37] hover:border-[#204B37] hover:bg-[#FFFFFF]'
      } ${className}`}
    >
      {speaking ? (
        <>
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#B8CEB5] animate-pulse shrink-0"
          />
          <Square className="w-3.5 h-3.5 fill-current shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>{stopLabel}</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5 text-[#204B37] shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>{idleText}</span>
        </>
      )}
    </button>
  );
}

const SIZE_CLASSES = {
  sm: 'w-9 h-9',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-20 h-20',
};

function renderPictogramSvg(kind) {
  switch (kind) {
    case 'seed':
      return (
        <>
          <rect x="6" y="6" width="52" height="52" rx="4" fill="#FFFFFF" stroke="#C9D8C7" strokeWidth="1.2" />
          <path d="M12 46C18 40 26 39 32 39C38 39 46 40 52 46V50H12V46Z" fill="#792E46" />
          <path d="M32 41V23" stroke="#204B37" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M32 29C24 29 19 24 20 17C27 17 32 21 32 29Z"
            fill="#204B37"
            stroke="#204B37"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M32 25C40 25 45 20 44 13C37 13 32 17 32 25Z"
            fill="#6F9272"
            stroke="#204B37"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <ellipse cx="32" cy="43" rx="4.5" ry="3" fill="#B8CEB5" stroke="#204B37" strokeWidth="1.2" />
        </>
      );

    case 'coins':
      return (
        <>
          <rect x="6" y="6" width="52" height="52" rx="4" fill="#FFFFFF" stroke="#C9D8C7" strokeWidth="1.2" />
          <circle cx="38" cy="37" r="12" fill="#B8CEB5" stroke="#204B37" strokeWidth="1.4" />
          <circle cx="27" cy="28" r="14" fill="#FFFFFF" stroke="#204B37" strokeWidth="1.5" />
          <circle cx="27" cy="28" r="10.5" fill="#FFFFFF" />
          <path
            d="M22 22H32M22 26.5H31.5M23 22C26.5 22 29 23.8 29 26.5C29 29.2 26.5 31 22.5 31L29.5 36.5"
            stroke="#204B37"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="19" r="5" fill="#204B37" />
          <path d="M41.8 19L43.4 20.6L46.4 17.4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'search':
      return (
        <>
          <rect x="6" y="6" width="52" height="52" rx="4" fill="#FFFFFF" stroke="#C9D8C7" strokeWidth="1.2" />
          <rect x="16" y="13" width="24" height="32" rx="2" fill="#FFFFFF" stroke="#204B37" strokeWidth="1.4" />
          <rect x="16" y="13" width="24" height="7" rx="1" fill="#204B37" />
          <path d="M21 26H33M21 32H29" stroke="#5A6B5E" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="38" cy="36" r="9.5" fill="#FFFFFF" stroke="#204B37" strokeWidth="1.6" />
          <path d="M45 43L51 49" stroke="#204B37" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M34.5 36L37 38.5L41.8 33.5" stroke="#204B37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );

    case 'raincrop':
      return (
        <>
          <rect x="6" y="6" width="52" height="52" rx="4" fill="#F3E7EA" stroke="#C9D8C7" strokeWidth="1.2" />
          <path
            d="M21 26H43C46.5 26 49 23.5 49 20.3C49 17.3 46.8 14.9 43.9 14.6C42.8 11.4 39.8 9.2 36.2 9.2C32.3 9.2 29 11.8 28.1 15.4C27.4 15.1 26.6 15 25.8 15C21.8 15 18.6 18.1 18.6 21.9C18.6 24.3 19.6 26 21 26Z"
            fill="#6F9272"
            stroke="#204B37"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M23 30L21 35M32 30L30 35M41 30L39 35" stroke="#204B37" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M28 50V40L37 34" stroke="#792E46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="39" cy="33" rx="4.5" ry="2.6" transform="rotate(-25 39 33)" fill="#B8CEB5" stroke="#204B37" strokeWidth="1.2" />
          <path d="M20 50H44" stroke="#204B37" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'phone':
      return (
        <>
          <rect x="6" y="6" width="52" height="52" rx="4" fill="#FFFFFF" stroke="#C9D8C7" strokeWidth="1.2" />
          <path
            d="M21 17L26 17L28.5 24L25 27C26.8 31 30 34.2 34 36L37 32.5L44 35V40C44 42.8 41.6 45 38.8 44.7C26.8 43.4 17.6 34.2 16.3 22.2C16 19.4 18.2 17 21 17Z"
            fill="#204B37"
            stroke="#204B37"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M36 16C41.5 16 46 20.5 46 26" stroke="#792E46" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M36 21C38.8 21 41 23.2 41 26" stroke="#792E46" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'video':
      return (
        <>
          <rect x="6" y="6" width="52" height="52" rx="4" fill="#FFFFFF" stroke="#C9D8C7" strokeWidth="1.2" />
          <rect x="13" y="15" width="38" height="27" rx="2" fill="#FFFFFF" stroke="#204B37" strokeWidth="1.5" />
          <path d="M27 22.5L38 28.5L27 34.5V22.5Z" fill="#204B37" stroke="#204B37" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="20" cy="48" r="3.2" fill="#6F9272" stroke="#204B37" strokeWidth="1.3" />
          <path d="M27 48H47" stroke="#204B37" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M27 48H36" stroke="#792E46" strokeWidth="1.8" strokeLinecap="round" />
        </>
      );

    case 'shield':
      return (
        <>
          <rect x="6" y="6" width="52" height="52" rx="4" fill="#FFFFFF" stroke="#C9D8C7" strokeWidth="1.2" />
          <path
            d="M32 12L48 18V31C48 41.5 41 48.5 32 52C23 48.5 16 41.5 16 31V18L32 12Z"
            fill="#204B37"
            stroke="#204B37"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M32 42V23" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <ellipse cx="27" cy="29" rx="4" ry="2.4" transform="rotate(-30 27 29)" fill="#6F9272" />
          <ellipse cx="37" cy="29" rx="4" ry="2.4" transform="rotate(30 37 29)" fill="#B8CEB5" />
          <ellipse cx="32" cy="22" rx="3" ry="4" fill="#FFFFFF" />
        </>
      );

    case 'weather':
      return (
        <>
          <rect x="6" y="6" width="52" height="52" rx="4" fill="#FFFFFF" stroke="#C9D8C7" strokeWidth="1.2" />
          <circle cx="24" cy="23" r="7.5" fill="#B8CEB5" stroke="#204B37" strokeWidth="1.4" />
          <path d="M24 11V13M24 33V35M12 23H14M34 23H36M15.5 14.5L17 16M31 30L32.5 31.5" stroke="#204B37" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M25 36H44C47.3 36 50 33.4 50 30.2C50 27.2 47.7 24.8 44.8 24.5C43.7 21.4 40.8 19.3 37.3 19.3C33.4 19.3 30.1 22 29.4 25.6C26 25.8 23.3 28.4 23.3 31.6C23.3 34 24 36 25 36Z"
            fill="#FFFFFF"
            stroke="#204B37"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M16 43H38C40.5 43 42 41.5 42 39.8" stroke="#204B37" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M20 48H43" stroke="#6F9272" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );

    case 'tractor':
      return (
        <>
          <rect x="6" y="6" width="52" height="52" rx="4" fill="#FFFFFF" stroke="#C9D8C7" strokeWidth="1.2" />
          <path d="M11 46H53" stroke="#204B37" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="24" y="18" width="14" height="14" rx="1" fill="#B8CEB5" stroke="#204B37" strokeWidth="1.4" />
          <path d="M24 27H45C46.5 27 47.5 28 47.5 29.5V37H22V27H24Z" fill="#204B37" stroke="#204B37" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M41 27V20H44" stroke="#204B37" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22" cy="39" r="7.5" fill="#204B37" />
          <circle cx="22" cy="39" r="3" fill="#FFFFFF" />
          <circle cx="44" cy="41" r="5" fill="#204B37" />
          <circle cx="44" cy="41" r="2" fill="#FFFFFF" />
        </>
      );

    case 'camera':
      return (
        <>
          <rect x="6" y="6" width="52" height="52" rx="4" fill="#FFFFFF" stroke="#C9D8C7" strokeWidth="1.2" />
          <path
            d="M14 23C14 20.8 15.8 19 18 19H23L25.5 15H38.5L41 19H46C48.2 19 50 20.8 50 23V43C50 45.2 48.2 47 46 47H18C15.8 47 14 45.2 14 43V23Z"
            fill="#204B37"
          />
          <circle cx="32" cy="33" r="10" fill="#FFFFFF" stroke="#C9D8C7" strokeWidth="1.4" />
          <circle cx="32" cy="33" r="7" fill="#204B37" />
          <path d="M32 37C29 36.5 27.5 34 28.5 30.5C32 30 34.5 32 35 35.5C34 36.5 33 37 32 37Z" fill="#6F9272" />
          <circle cx="43.5" cy="24" r="1.8" fill="#B8CEB5" />
        </>
      );

    default:
      return renderPictogramSvg('shield');
  }
}

/**
 * FarmerPictogram
 * High-contrast, flat solid-vector agricultural pictograms
 * designed for instant recognition by low-literacy farmers.
 */
export function FarmerPictogram({ kind, size = 'md', className = '' }) {
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.md;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${sizeClass} ${className}`}
    >
      {renderPictogramSvg(kind)}
    </svg>
  );
}

/**
 * VisualGuideStrip
 * Simple horizontal 3-or-4 step visual picture + number badge guide strip
 * with optional spoken audio support for low-literacy users.
 */
export function VisualGuideStrip({
  title,
  steps = [],
  speakTextEn,
  speakTextHi,
  className = '',
}) {
  const { language } = usePortal();
  const colsClass =
    steps.length === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : steps.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : 'grid-cols-1 sm:grid-cols-3';

  return (
    <section
      aria-label={title || (language === 'hi' ? 'सरल चरण मार्गदर्शिका' : 'Quick Visual Guide')}
      className={`rounded-sm border border-[#C9D8C7] bg-white p-5 ${className}`}
    >
      {(title || speakTextEn || speakTextHi) && (
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#204B37]/10">
          {title && (
            <h2 className="font-serif-editorial text-xl sm:text-2xl font-normal text-[#204B37]">{title}</h2>
          )}
          {(speakTextEn || speakTextHi) && (
            <VoiceSpeakButton textEn={speakTextEn} textHi={speakTextHi} />
          )}
        </div>
      )}

      <div className={`grid ${colsClass} gap-3`}>
        {steps.map((step, index) => {
          const IconComponent = step.icon;
          const stepNumber = step.step ?? index + 1;
          const stepLabel = step.label || step.title || '';

          return (
            <div
              key={step.id || index}
              className="flex sm:flex-col items-center sm:text-center gap-3 rounded-sm border border-[#C9D8C7] bg-[#FFFFFF]/55 p-4"
            >
              <div className="relative shrink-0 flex items-center justify-center">
                {step.kind ? (
                  <FarmerPictogram kind={step.kind} size="md" />
                ) : IconComponent ? (
                  <div className="w-12 h-12 rounded-sm bg-[#FFFFFF] border border-[#C9D8C7] flex items-center justify-center text-[#204B37]">
                    <IconComponent className="w-5 h-5" strokeWidth={1.4} aria-hidden="true" />
                  </div>
                ) : null}
                <span
                  aria-hidden="true"
                  className="absolute -top-2 -left-2 w-5 h-5 rounded-sm bg-[#204B37] text-white text-[11px] font-medium flex items-center justify-center border border-[#FFFFFF]"
                >
                  {stepNumber}
                </span>
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-[#204B37] leading-snug">
                  <span className="sr-only">{stepNumber}. </span>
                  {stepLabel}
                </p>
                {step.sublabel && (
                  <p className="text-xs text-[#5A6B5E] mt-0.5 leading-snug">
                    {step.sublabel}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
