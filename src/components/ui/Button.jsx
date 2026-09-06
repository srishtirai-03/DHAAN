/**
 * DHAAN Button — Reusable pill-shaped button primitive.
 *
 * Variants:
 *   primary   — solid brand green (Farmer/User actions)
 *   secondary — outline/soft sage
 *   admin     — solid terracotta (Admin actions)
 *   ghost     — transparent with text color
 *
 * Props:
 *   variant, size ('sm' | 'md' | 'lg'), fullWidth, icon, children, ...rest
 */

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon: Icon,
  children,
  className = '',
  disabled = false,
  ...rest
}) {
  const baseClasses = 'dhaan-btn';
  const variantClass = `dhaan-btn--${variant}`;
  const sizeClass = `dhaan-btn--${size}`;
  const widthClass = fullWidth ? 'dhaan-btn--full' : '';
  const disabledClass = disabled ? 'dhaan-btn--disabled' : '';

  return (
    <button
      className={`${baseClasses} ${variantClass} ${sizeClass} ${widthClass} ${disabledClass} ${className}`.trim()}
      disabled={disabled}
      {...rest}
    >
      {Icon && <Icon size={size === 'lg' ? 24 : size === 'sm' ? 16 : 20} />}
      {children && <span>{children}</span>}
    </button>
  );
}
