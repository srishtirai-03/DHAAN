import {
  Users,
  Shield,
  FileCheck,
  AlertTriangle,
  ClipboardCheck,
  CheckCircle2,
  Clock,
  FileText,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { getDashboardStats } from "../data/mockData";

export default function Dashboard() {
  const { tickets, verifications, recentActivity } = useApp();
  const stats = getDashboardStats(tickets, verifications);

  const statCards = [
    { label: "Total Farmers", value: stats.totalFarmers, icon: Users, color: "green" },
    { label: "Active Insurance", value: stats.activeInsurance, icon: Shield, color: "green" },
    { label: "Applied Insurance", value: stats.appliedInsurance, icon: FileText, color: "blue" },
    { label: "Approved Insurance", value: stats.approvedInsurance, icon: FileCheck, color: "green" },
    { label: "Pending Insurance", value: stats.pendingInsurance, icon: Clock, color: "amber" },
    { label: "Discrepancy Tickets", value: stats.discrepancyTickets, icon: AlertTriangle, color: "red" },
    { label: "Pending Verification", value: stats.pendingVerification, icon: ClipboardCheck, color: "amber" },
    { label: "Resolved Cases", value: stats.resolvedCases, icon: CheckCircle2, color: "green" },
  ];

  const insuranceOverview = [
    { label: "Active", count: stats.activeInsurance },
    { label: "Applied", count: stats.appliedInsurance },
    { label: "Under Review", count: stats.underReviewInsurance },
    { label: "Approved", count: stats.approvedInsurance },
    { label: "Pending", count: stats.pendingInsurance },
  ];

  const verificationOverview = [
    { label: "New Tickets", count: stats.newTickets },
    { label: "Assigned", count: stats.assignedTickets },
    { label: "Under Verification", count: stats.underVerification },
    { label: "Resolved", count: stats.resolvedCases },
  ];

  return (
    <div>
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Overview of PMFBY insurance and verification activity</p>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid">
        {statCards.map((card) => (
          <div className="stat-card" key={card.label}>
            <div className={`stat-card-icon ${card.color}`}>
              <card.icon size={24} />
            </div>
            <div className="stat-card-content">
              <h3>{card.value}</h3>
              <p>{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Overview Sections */}
      <div className="dashboard-sections">
        <div className="card">
          <div className="card-header">Insurance Overview</div>
          <div className="card-body">
            <ul className="overview-list">
              {insuranceOverview.map((item) => (
                <li key={item.label}>
                  <span>{item.label}</span>
                  <span className="overview-count">{item.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="card">
          <div className="card-header">Verification Overview</div>
          <div className="card-body">
            <ul className="overview-list">
              {verificationOverview.map((item) => (
                <li key={item.label}>
                  <span>{item.label}</span>
                  <span className="overview-count">{item.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="card-header">Recent Activity</div>
        <div className="card-body">
          <ul className="activity-feed">
            {recentActivity.map((item) => (
              <li key={item.id} className="activity-item">
                <div className={`activity-dot ${item.type}`} />
                <div>
                  <p className="activity-text">{item.description}</p>
                  <p className="activity-time">{item.timestamp}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
