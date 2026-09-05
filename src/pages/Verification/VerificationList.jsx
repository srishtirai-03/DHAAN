import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, ClipboardCheck } from "lucide-react";
import { useApp } from "../../context/AppContext";
import StatusBadge from "../../components/common/StatusBadge";

export default function VerificationList() {
  const { tickets, farmers, agents } = useApp();
  const navigate = useNavigate();

  const verificationTickets = useMemo(() => {
    return tickets
      .filter((t) => t.status !== "New")
      .map((t) => {
        const farmer = farmers.find((f) => f.farmerId === t.farmerId);
        const agent = t.assignedAgentId ? agents.find((a) => a.agentId === t.assignedAgentId) : null;
        return {
          ...t,
          farmerName: farmer?.name || "Unknown",
          agentName: agent?.name || "—",
        };
      });
  }, [tickets, farmers, agents]);

  return (
    <div>
      <div className="page-header">
        <h2>Verification</h2>
        <p>Track field verification progress for assigned discrepancy tickets</p>
      </div>

      <div className="card">
        <div className="card-body">
          {verificationTickets.length === 0 ? (
            <div className="empty-state">
              <ClipboardCheck size={48} />
              <h3>No verifications in progress</h3>
              <p>Tickets will appear here once a field agent has been assigned.</p>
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
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {verificationTickets.map((t) => (
                    <tr key={t.ticketId}>
                      <td><strong>{t.ticketId}</strong></td>
                      <td>{t.farmerName} ({t.farmerId})</td>
                      <td>{t.issueType}</td>
                      <td>{t.agentName}</td>
                      <td><StatusBadge status={t.status} /></td>
                      <td>
                        {t.status === "Resolved" ? (
                          <button
                            className="btn btn-sm btn-outline"
                            onClick={() => navigate(`/admin/verification/${t.ticketId}/result`)}
                          >
                            <Eye size={14} />
                            View Result
                          </button>
                        ) : (
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => navigate(`/admin/verification/${t.ticketId}`)}
                          >
                            <ClipboardCheck size={14} />
                            Open Verification
                          </button>
                        )}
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
