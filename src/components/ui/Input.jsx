/**
 * DHAAN Input — Accessible form input with label, icon, and error state.
 *
 * Props:
 *   label     — visible label text (always rendered as <label>)
 *   icon      — lucide-react icon component
 *   error     — error message string
 *   id        — unique input id (required for accessibility)
 *   ...rest   — passed to <input>
 */

export default function Input({
  label,
  icon: Icon,
  error,
  id,
  className = '',
  ...rest
}) {
  return (
    <div className={`dhaan-input-group ${error ? 'dhaan-input-group--error' : ''}`}>
      {label && (
        <label htmlFor={id} className="dhaan-input-label">
          {label}
        </label>
      )}
      <div className="dhaan-input-wrapper">
        {Icon && (
          <span className="dhaan-input-icon">
            <Icon size={22} />
          </span>
        )}
        <input
          id={id}
          className={`dhaan-input ${Icon ? 'dhaan-input--with-icon' : ''} ${className}`.trim()}
          {...rest}
        />
      </div>
      {error && (
        <span className="dhaan-input-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
