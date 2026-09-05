import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Shield,
  AlertTriangle,
  ClipboardCheck,
  Sprout,
} from "lucide-react";

const navItems = [
  { path: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/admin/farmers", label: "Farmers", icon: Users },
  { path: "/admin/insurance", label: "Insurance", icon: Shield },
  { path: "/admin/discrepancies", label: "Discrepancies & Agents", icon: AlertTriangle },
  { path: "/admin/verification", label: "Verification & Reports", icon: ClipboardCheck },
];

export default function Sidebar() {
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/admin/dashboard") return location.pathname === "/admin/dashboard" || location.pathname === "/admin";
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Sprout size={28} />
          <h1>DHAAN</h1>
        </div>
        <p>Admin Portal</p>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={`sidebar-nav-item ${isActive(item.path) ? "active" : ""}`}
            end={item.path === "/admin/dashboard"}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>DHAAN v1.0 — PMFBY</p>
        <p>© 2025 DHAAN Admin Portal</p>
      </div>
    </aside>
  );
}
