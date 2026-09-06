/**
 * DHAAN Badge — Status pill with tinted background.
 *
 * Props:
 *   variant  — 'success' | 'warning' | 'error' | 'info' | 'terracotta' | 'brand'
 *   size     — 'sm' | 'md' | 'lg'
 *   children — badge text
 */

export default function Badge({
  variant = 'brand',
  size = 'md',
  children,
  className = '',
  ...rest
}) {
  return (
    <span
      className={`dhaan-badge dhaan-badge--${variant} dhaan-badge--${size} ${className}`.trim()}
      {...rest}
    >
      {children}
    </span>
  );
}
