export default function StatusBadge({ status }) {
  const classMap = {
    Active: "badge-active",
    Approved: "badge-approved",
    Resolved: "badge-resolved",
    Available: "badge-available",
    Applied: "badge-applied",
    New: "badge-new",
    "Under Review": "badge-under-review",
    Assigned: "badge-assigned",
    "On Field": "badge-on-field",
    Pending: "badge-pending",
    "Under Verification": "badge-under-verification",
    Unavailable: "badge-unavailable",
  };

  const cls = classMap[status] || "badge-applied";

  return <span className={`badge ${cls}`}>{status}</span>;
}

export function PriorityBadge({ priority }) {
  const classMap = {
    High: "badge-priority-high",
    Medium: "badge-priority-medium",
    Low: "badge-priority-low",
  };

  return <span className={`badge ${classMap[priority] || ""}`}>{priority}</span>;
}
