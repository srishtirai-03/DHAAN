import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, FileText } from "lucide-react";
import { useApp } from "../../context/AppContext";
import StatusBadge from "../../components/common/StatusBadge";

export default function ReportsList() {
  const { tickets, farmers, agents, verifications } = useApp();
  const navigate = useNavigate();

  const resolvedTickets = useMemo(() => {
    return tickets
      .filter((t) => t.status === "Resolved")
      .map((t) => {
        const farmer = farmers.find((f) => f.farmerId === t.farmerId);
        const agent = t.assignedAgentId ? agents.find((a) => a.agentId === t.assignedAgentId) : null;
        const v = verifications.find((v) => v.ticketId === t.ticketId);
        return {
          ...t,
          farmerName: farmer?.name || "Unknown",
          agentName: agent?.name || "—",
          damageStatus: v ? `${v.damageType} — ${v.damageLevel}` : "N/A",
          verificationDate: v?.verificationDate || "N/A",
        };
      });
  }, [tickets, farmers, agents, verifications]);

  return (
    <div>
      <div className="page-header">
        <h2>Reports</h2>
        <p>Resolved verification reports and completed field inspections</p>
      </div>

      <div className="card">
        <div className="card-body">
          {resolvedTickets.length === 0 ? (
            <div className="empty-state">
              <FileText size={48} />
              <h3>No resolved reports yet</h3>
              <p>Completed verification reports will appear here.</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Ticket ID</th>
                    <th>Farmer</th>
                    <th>Issue</th>
                    <th>Assigned Agent</th>
                    <th>Damage Status</th>
                    <th>Verification Date</th>
                    <th>Resolution</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {resolvedTickets.map((t) => (
                    <tr key={t.ticketId}>
                      <td><strong>{t.ticketId}</strong></td>
                      <td>{t.farmerName} ({t.farmerId})</td>
                      <td>{t.issueType}</td>
                      <td>{t.agentName}</td>
                      <td>{t.damageStatus}</td>
                      <td>{t.verificationDate}</td>
                      <td><StatusBadge status="Resolved" /></td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline"
                          onClick={() => navigate(`/admin/reports/${t.ticketId}`)}
                        >
                          <Eye size={14} />
                          View Report
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
