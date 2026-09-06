/**
 * DHAAN Tabs — Reusable tab switcher component.
 * Used primarily by the Login Gateway for Farmer/User vs Admin switching.
 *
 * Props:
 *   tabs     — array of { key, label, icon, activeColor? }
 *   active   — current active tab key
 *   onChange — callback with the tab key
 */

export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className="dhaan-tabs" role="tablist">
      {tabs.map(tab => {
        const isActive = active === tab.key;
        const Icon = tab.icon;
        const activeStyle = isActive && tab.activeColor
          ? { backgroundColor: tab.activeColor, color: '#FFFFFF', borderColor: tab.activeColor }
          : {};

        return (
          <button
            key={tab.key}
            role="tab"
            aria-selected={isActive}
            className={`dhaan-tab ${isActive ? 'dhaan-tab--active' : ''}`}
            style={activeStyle}
            onClick={() => onChange(tab.key)}
            type="button"
          >
            {Icon && <Icon size={22} />}
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
