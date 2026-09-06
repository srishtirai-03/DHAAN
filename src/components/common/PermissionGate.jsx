import { useState } from 'react';
import { Lock, Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';

/**
 * PermissionGate — wraps content that farm workers need permission for.
 * If the user is a worker, shows a blurred overlay with "Request Permission" button.
 * For owner/renter, renders children normally.
 *
 * Props:
 *   children    — the gated content
 *   action      — short description of the action (e.g. "upload photos")
 *   ownerName   — name of the owner to request permission from
 */
export default function PermissionGate({ children, action, ownerName = 'the owner' }) {
  const { permissions } = useAuth();
  const { t } = useLanguage();
  const [requested, setRequested] = useState(false);

  // Not restricted — render children directly
  if (!permissions.needsApproval) {
    return children;
  }

  return (
    <div className="permission-gate">
      {children}
      <div className="permission-gate__overlay">
        <div className="permission-gate__icon">
          <Lock size={24} />
        </div>
        <p className="permission-gate__text">
          {action ? `Permission needed to ${action}` : t.permissions.permissionNeeded}
          {ownerName ? ` from ${ownerName}` : ''}
        </p>
        {requested ? (
          <span style={{
            color: 'var(--color-success)',
            fontWeight: 600,
            fontSize: '0.9rem',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}>
            ✓ {t.permissions.requestSent}
          </span>
        ) : (
          <button
            className="permission-gate__btn"
            onClick={() => setRequested(true)}
          >
            <Send size={16} style={{ marginRight: 6, display: 'inline' }} />
            {t.permissions.requestPermission}
          </button>
        )}
      </div>
    </div>
  );
}
