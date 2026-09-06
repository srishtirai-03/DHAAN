/**
 * DHAAN Card — Reusable card surface component.
 *
 * Props:
 *   hover     — enables hover shadow/lift effect
 *   padding   — 'sm' | 'md' | 'lg'
 *   className — additional classes
 */

export default function Card({
  children,
  hover = false,
  padding = 'md',
  className = '',
  ...rest
}) {
  const baseClasses = 'dhaan-card';
  const hoverClass = hover ? 'dhaan-card--hover' : '';
  const paddingClass = `dhaan-card--pad-${padding}`;

  return (
    <div
      className={`${baseClasses} ${hoverClass} ${paddingClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
