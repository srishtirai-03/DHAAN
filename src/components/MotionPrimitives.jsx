import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
  );
}

/**
 * 2. Skeleton Handoff
 * Smoothly cross-fades from a pulsing structured skeleton into live content.
 */
export function SkeletonHandoff({ loading, skeleton, children, className = '' }) {
  if (loading) {
    return (
      <div aria-busy="true" aria-live="polite" className={className}>
        {skeleton}
      </div>
    );
  }
  return <div className={`handoff-reveal ${className}`}>{children}</div>;
}

export function PortalSkeletonGrid({ cards = 4 }) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-7 w-64 rounded-sm skeleton-shimmer" />
        <div className="h-4 w-96 max-w-full rounded-sm skeleton-shimmer" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: cards }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-sm border border-[#C9D8C7] bg-white p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-3 w-24 rounded-sm skeleton-shimmer" />
              <div className="h-8 w-8 rounded-sm skeleton-shimmer" />
            </div>
            <div className="h-7 w-28 rounded-sm skeleton-shimmer" />
            <div className="h-3 w-36 rounded-sm skeleton-shimmer" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 h-64 rounded-sm border border-[#C9D8C7] bg-white p-5">
          <div className="h-5 w-48 rounded-sm skeleton-shimmer mb-4" />
          <div className="h-44 w-full rounded-sm skeleton-shimmer" />
        </div>
        <div className="lg:col-span-5 h-64 rounded-sm border border-[#C9D8C7] bg-white p-5 space-y-3">
          <div className="h-5 w-40 rounded-sm skeleton-shimmer" />
          <div className="h-20 w-full rounded-sm skeleton-shimmer" />
          <div className="h-20 w-full rounded-sm skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}

/**
 * 3. Tab Pill Glide
 * Measures active button geometry and glides an active highlight pill underneath.
 */
export function GlideTabs({
  items,
  value,
  onChange,
  variant = 'pills',
  ariaLabel = 'Filter options',
  className = '',
}) {
  const containerRef = useRef(null);
  const btnRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });

  useLayoutEffect(() => {
    const update = () => {
      const container = containerRef.current;
      const activeBtn = btnRefs.current[value];
      if (!container || !activeBtn) return;
      setIndicator({
        left: activeBtn.offsetLeft,
        top: activeBtn.offsetTop,
        width: activeBtn.offsetWidth,
        height: activeBtn.offsetHeight,
        ready: true,
      });
    };
    update();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    if (ro && containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', update);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [value, items]);

  const isSegmented = variant === 'segmented';
  const isUnderline = variant === 'underline';

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-flex flex-wrap items-center ${
        isSegmented
          ? 'rounded-sm border border-[#C9D8C7] bg-white p-1 gap-1'
          : isUnderline
          ? 'w-full grid grid-cols-3 border-b border-[#C9D8C7] bg-[#FFFFFF]'
          : 'gap-1 rounded-sm border border-[#C9D8C7] bg-white p-1'
      } ${className}`}
    >
      {indicator.ready && (
        <span
          aria-hidden="true"
          style={{
            width: `${indicator.width}px`,
            height: isUnderline ? '2px' : `${indicator.height}px`,
            transform: isUnderline
              ? `translate3d(${indicator.left}px, ${indicator.top + indicator.height - 2}px, 0)`
              : `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
            transition: prefersReducedMotion()
              ? 'none'
              : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={`pointer-events-none absolute left-0 top-0 ${
            isUnderline
              ? 'bg-[#204B37]'
              : isSegmented
              ? 'rounded-sm bg-[#204B37]'
              : 'rounded-sm bg-[#FFFFFF] border border-[#204B37]/40'
          }`}
        />
      )}

      {items.map((item) => {
        const Icon = item.icon;
        const active = value === item.id;
        return (
          <button
            key={item.id}
            ref={(el) => {
              btnRefs.current[item.id] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={`relative z-10 inline-flex items-center justify-center gap-1.5 transition-colors duration-200 ${
              isSegmented
                ? 'rounded-sm px-4 sm:px-5 py-2 text-sm font-medium'
                : isUnderline
                ? 'px-3 py-3.5 text-xs sm:text-sm font-medium'
                : 'rounded-sm px-3 py-1 text-xs font-medium'
            } ${
              active
                ? isUnderline
                  ? 'text-[#204B37] bg-white/75'
                  : isSegmented
                  ? 'text-white'
                  : 'text-[#204B37]'
                : 'text-[#5A6B5E] hover:text-[#204B37]'
            }`}
          >
            {Icon && <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * 4. Toggle Squash
 * Tactile switch whose thumb stretches horizontally mid-travel and snaps with bounce.
 */
export function SquashToggle({
  checked,
  onChange,
  label,
  ariaLabel,
  size = 'sm',
  className = '',
}) {
  const hasInteracted = useRef(false);
  const travel = size === 'md' ? '20px' : '16px';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel || label}
      onClick={() => {
        hasInteracted.current = true;
        onChange?.(!checked);
      }}
      className={`inline-flex items-center gap-2 rounded-full select-none transition-colors ${className}`}
    >
      <span
        style={{ '--toggle-travel': travel }}
        className={`relative inline-flex items-center rounded-full border p-0.5 transition-colors duration-200 ${
          size === 'md' ? 'h-6 w-11' : 'h-5 w-9'
        } ${
          checked
            ? 'border-[#204B37] bg-[#204B37]'
            : 'border-[#C9D8C7] bg-white'
        }`}
      >
        <span
          className={`inline-block rounded-full ${
            size === 'md' ? 'h-4.5 w-4.5' : 'h-3.5 w-3.5'
          } ${
            checked ? 'bg-[#FFFFFF]' : 'bg-[#5A6B5E]'
          } ${
            hasInteracted.current
              ? checked
                ? 'toggle-thumb-on'
                : 'toggle-thumb-off'
              : checked
              ? size === 'md'
                ? 'translate-x-[20px]'
                : 'translate-x-[16px]'
              : 'translate-x-0'
          }`}
        />
      </span>
      {label && <span className="text-xs font-semibold">{label}</span>}
    </button>
  );
}

/**
 * 5. Origin-aware Menu
 * Computes transformOrigin from trigger placement and animates from the exact corner.
 */
export function OriginAwareMenu({
  open,
  origin = 'top-left',
  className = '',
  style,
  children,
  ...props
}) {
  const menuRef = useRef(null);
  const [resolvedOrigin, setResolvedOrigin] = useState(origin);

  useLayoutEffect(() => {
    if (!open || !menuRef.current) return;
    const rect = menuRef.current.getBoundingClientRect();
    if (origin === 'top-left' && rect.right > window.innerWidth - 8) {
      setResolvedOrigin('top-right');
    } else if (origin === 'top-right' && rect.left < 8) {
      setResolvedOrigin('top-left');
    } else {
      setResolvedOrigin(origin);
    }
  }, [open, origin]);

  if (!open) return null;

  const originMap = {
    'top-left': { transformOrigin: 'top left', '--origin-y': '-6px' },
    'top-right': { transformOrigin: 'top right', '--origin-y': '-6px' },
    'bottom-right': { transformOrigin: 'bottom right', '--origin-y': '8px' },
    'bottom-left': { transformOrigin: 'bottom left', '--origin-y': '8px' },
  };

  const originVars = originMap[resolvedOrigin] || originMap['top-left'];

  return (
    <div
      ref={menuRef}
      style={{ ...originVars, ...style }}
      className={`origin-aware-menu ${
        resolvedOrigin === 'top-right' && origin === 'top-left' ? 'left-auto right-0' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * 6. Magnetic Button
 * Subtle cursor attraction toward the pointer center, releasing cleanly on mouseleave.
 */
export function MagneticButton({
  as: Component = 'button',
  strength = 0.24,
  maxOffset = 7,
  className = '',
  children,
  style,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e) => {
    if (prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rawX = (e.clientX - cx) * strength;
    const rawY = (e.clientY - cy) * strength;
    const clamp = (v) => Math.max(-maxOffset, Math.min(maxOffset, v));
    setOffset({ x: clamp(rawX), y: clamp(rawY), active: true });
  };

  const handleLeave = () => {
    setOffset({ x: 0, y: 0, active: false });
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: prefersReducedMotion()
          ? 'none'
          : offset.active
          ? 'transform 90ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 380ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        ...style,
      }}
      className={className}
      {...props}
    >
      <span
        className="inline-flex items-center justify-center gap-2 pointer-events-none"
        style={{
          transform: `translate3d(${(offset.x * 0.35).toFixed(1)}px, ${(offset.y * 0.35).toFixed(1)}px, 0)`,
          transition: prefersReducedMotion()
            ? 'none'
            : offset.active
            ? 'transform 90ms ease-out'
            : 'transform 380ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        {children}
      </span>
    </Component>
  );
}

/**
 * 7. Button to Progress
 * Morphs inline into an active animated progress fill sweep and crisp completion tick.
 */
export function ProgressButton({
  loading = false,
  done = false,
  progressLabel = 'Processing...',
  doneLabel = 'Completed',
  disabled = false,
  className = '',
  children,
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      aria-busy={loading}
      className={`relative overflow-hidden transition-all duration-200 ${
        loading ? 'cursor-wait' : ''
      } ${done && !loading ? '!bg-[#183829]' : ''} ${className}`}
      {...props}
    >
      {/* Solid sliding progress bar when active */}
      {loading && (
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[#204B37]/25 pointer-events-none overflow-hidden"
        >
          <span className="block h-full w-2/3 bg-[#B8CEB5]/65 btn-progress-sweep" />
          <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B8CEB5]" />
        </span>
      )}

      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
            <span>{progressLabel}</span>
          </>
        ) : done ? (
          <>
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{doneLabel}</span>
          </>
        ) : (
          children
        )}
      </span>
    </button>
  );
}

/**
 * 8. Velocity Tilt
 * Tracks cursor position and movement velocity to apply smooth 3D perspective tilt.
 */
export function VelocityTiltCard({
  as: Component = 'div',
  maxTilt = 4.5,
  className = '',
  style,
  children,
  ...props
}) {
  const cardRef = useRef(null);
  const prevPointer = useRef({ x: 0, y: 0, t: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handleMove = (e) => {
    if (prefersReducedMotion() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1

    const now = performance.now();
    const dt = Math.max(8, now - (prevPointer.current.t || now - 16));
    const vx = ((e.clientX - (prevPointer.current.x || e.clientX)) / dt) * 16;
    const vy = ((e.clientY - (prevPointer.current.y || e.clientY)) / dt) * 16;
    prevPointer.current = { x: e.clientX, y: e.clientY, t: now };

    const clamp = (v) => Math.max(-maxTilt, Math.min(maxTilt, v));
    const ry = clamp((px - 0.5) * maxTilt * 1.6 + vx * 0.18);
    const rx = clamp(-(py - 0.5) * maxTilt * 1.6 - vy * 0.18);

    setTilt({
      rx,
      ry,
      active: true,
    });
  };

  const handleLeave = () => {
    prevPointer.current = { x: 0, y: 0, t: 0 };
    setTilt({ rx: 0, ry: 0, active: false });
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
        transition: prefersReducedMotion()
          ? 'none'
          : tilt.active
          ? 'transform 110ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
        transformStyle: 'preserve-3d',
        ...style,
      }}
      className={`relative ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

/**
 * 9. Hold to Confirm
 * Press-and-hold safeguard for critical actions. Releasing early cancels cleanly.
 */
export function HoldToConfirmButton({
  onConfirm,
  holdDurationMs = 950,
  label = 'Hold to Confirm',
  holdingLabel = 'Keep holding...',
  confirmedLabel = 'Confirmed',
  variant = 'danger',
  disabled = false,
  className = '',
  title,
}) {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const rafRef = useRef(null);
  const startRef = useRef(0);
  const doneRef = useRef(false);

  const cancelHold = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    setHolding(false);
    if (!doneRef.current) setProgress(0);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const startHold = () => {
    if (disabled || confirmed) return;
    doneRef.current = false;
    setHolding(true);
    startRef.current = performance.now();

    const tick = (now) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(100, (elapsed / holdDurationMs) * 100);
      setProgress(pct);
      if (pct >= 100) {
        doneRef.current = true;
        setHolding(false);
        setConfirmed(true);
        onConfirm?.();
        setTimeout(() => {
          setConfirmed(false);
          setProgress(0);
        }, 1200);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const isDanger = variant === 'danger';

  return (
    <button
      type="button"
      disabled={disabled}
      title={title || `${label} (press and hold)`}
      aria-label={`${label} — press and hold to confirm`}
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') cancelHold();
      }}
      className={`relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-sm border select-none transition-colors ${
        isDanger
          ? 'border-[#792E46] text-[#5E2135] bg-white hover:bg-[#F3E7EA]'
          : 'border-[#204B37] text-[#204B37] bg-[#FFFFFF] hover:bg-white'
      } ${holding ? 'scale-[0.98]' : ''} ${className}`}
    >
      {/* Sweep progress background */}
      <span
        aria-hidden="true"
        style={{ width: `${progress}%` }}
        className={`absolute inset-y-0 left-0 pointer-events-none transition-none ${
          isDanger ? 'bg-[#792E46]/20' : 'bg-[#6F9272]/35'
        }`}
      />
      <span className="relative z-10 inline-flex items-center gap-1">
        {confirmed ? (
          <>
            <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{confirmedLabel}</span>
          </>
        ) : holding ? (
          <span>{holdingLabel}</span>
        ) : (
          <span>{label}</span>
        )}
      </span>
    </button>
  );
}

/**
 * 10. Liquid Heart
 * Bookmark/favorite heart button with SVG wave-masked rising liquid fill & pop burst.
 */
export function LiquidHeartButton({
  active = false,
  onToggle,
  label = 'Save',
  size = 'sm',
  showLabel = false,
  className = '',
}) {
  const clipId = useId();
  const [bursting, setBursting] = useState(false);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!active && !prefersReducedMotion()) {
      setBursting(true);
      setTimeout(() => setBursting(false), 600);
    }
    onToggle?.();
  };

  const dim = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? `Remove ${label} from saved` : `Save ${label}`}
      title={active ? 'Saved' : label}
      className={`relative inline-flex items-center gap-1.5 rounded-sm border px-2 py-1 text-xs font-medium transition-colors ${
        active
          ? 'border-[#792E46] bg-[#F3E7EA] text-[#5E2135]'
          : 'border-[#C9D8C7] bg-white text-[#5A6B5E] hover:border-[#792E46] hover:text-[#5E2135]'
      } ${className}`}
    >
      <span className={`relative inline-flex items-center justify-center ${active ? 'heart-pop-active' : ''}`}>
        {bursting && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-0">
            <span
              style={{ '--tx': '-10px', '--ty': '-12px' }}
              className="heart-droplet absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-[#792E46]"
            />
            <span
              style={{ '--tx': '10px', '--ty': '-12px' }}
              className="heart-droplet absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-[#B8CEB5]"
            />
            <span
              style={{ '--tx': '0px', '--ty': '-15px' }}
              className="heart-droplet absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-[#6F9272]"
            />
          </span>
        )}

        <svg viewBox="0 0 24 24" className={dim} aria-hidden="true">
          <defs>
            <clipPath id={clipId}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </clipPath>
          </defs>

          {/* Liquid rising wave clipped to heart silhouette */}
          <g clipPath={`url(#${clipId})`}>
            <g
              style={{
                transform: active ? 'translateY(1px)' : 'translateY(24px)',
                transition: prefersReducedMotion()
                  ? 'none'
                  : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <path
                className="liquid-wave-track"
                d="M0 4 Q6 1 12 4 T24 4 T36 4 T48 4 V28 H0 Z"
                fill="#792E46"
              />
              <path
                className="liquid-wave-track"
                d="M0 6 Q6 3 12 6 T24 6 T36 6 T48 6 V28 H0 Z"
                fill="#B8CEB5"
                opacity="0.55"
              />
            </g>
          </g>

          {/* Heart outline */}
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill="none"
            stroke={active ? '#5E2135' : 'currentColor'}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showLabel && <span>{active ? 'Saved' : label}</span>}
    </button>
  );
}
