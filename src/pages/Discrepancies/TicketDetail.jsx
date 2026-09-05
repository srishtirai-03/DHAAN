import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Shield,
  AlertTriangle,
  ClipboardCheck,
  UserPlus,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import StatusBadge, { PriorityBadge } from "../../components/common/StatusBadge";
import Modal from "../../components/common/Modal";

export default function TicketDetail() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const { tickets, farmers, insurance, agents, verifications, assignAgent } = useApp();
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(null);

  const ticket = tickets.find((t) => t.ticketId === ticketId);
  const farmer = ticket ? farmers.find((f) => f.farmerId === ticket.farmerId) : null;
  const farmerIns = ticket ? insurance.find((i) => i.farmerId === ticket.farmerId) : null;
  const assignedAgent = ticket?.assignedAgentId
    ? agents.find((a) => a.agentId === ticket.assignedAgentId)
    : null;
  const verification = verifications.find((v) => v.ticketId === ticketId);

  if (!ticket) {
    return (
      <div className="empty-state">
        <h3>Ticket not found</h3>
        <p>No ticket found for ID: {ticketId}</p>
        <button className="btn btn-primary mt-md" onClick={() => navigate("/admin/discrepancies")}>
          Back to Discrepancies
        </button>
      </div>
    );
  }

  const handleAssign = () => {
    if (selectedAgent) {
      assignAgent(ticket.ticketId, selectedAgent);
      setShowAssignModal(false);
      setSelectedAgent(null);
    }
  };

  return (
    <div>
      <button className="back-link" onClick={() => navigate("/admin/discrepancies")}>
        <ArrowLeft size={16} />
        Back to Discrepancies
      </button>

      <div className="page-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <h2>Ticket {ticket.ticketId}</h2>
          <p>{ticket.issueType} — {farmer?.name} ({ticket.farmerId})</p>
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <PriorityBadge priority={ticket.priority} />
          <StatusBadge status={ticket.status} />
        </div>
      </div>

      <div className="detail-grid">
        {/* Farmer Details */}
        {farmer && (
          <div className="detail-section">
            <div className="detail-section-header">
              <User size={18} />
              Farmer Details
            </div>
            <div className="detail-section-body">
              <div className="detail-row"><span className="detail-label">Farmer ID</span><span className="detail-value">{farmer.farmerId}</span></div>
              <div className="detail-row"><span className="detail-label">Name</span><span className="detail-value">{farmer.name}</span></div>
              <div className="detail-row"><span className="detail-label">Village</span><span className="detail-value">{farmer.village}, {farmer.district}</span></div>
              <div className="detail-row"><span className="detail-label">Contact</span><span className="detail-value">{farmer.contact}</span></div>
              <div className="detail-row"><span className="detail-label">Current Crop</span><span className="detail-value">{farmer.currentCrop}</span></div>
              <div className="detail-row"><span className="detail-label">Insured Crop</span><span className="detail-value">{farmer.insuredCrop}</span></div>
            </div>
          </div>
        )}

        {/* Insurance Details */}
        <div className="detail-section">
          <div className="detail-section-header">
            <Shield size={18} />
            Insurance Details
          </div>
          <div className="detail-section-body">
            {farmerIns ? (
              <>
                <div className="detail-row"><span className="detail-label">Policy ID</span><span className="detail-value">{farmerIns.policyId}</span></div>
                <div className="detail-row"><span className="detail-label">Scheme</span><span className="detail-value">{farmerIns.scheme}</span></div>
                <div className="detail-row"><span className="detail-label">Insured Crop</span><span className="detail-value">{farmerIns.insuredCrop}</span></div>
                <div className="detail-row"><span className="detail-label">Insured Area</span><span className="detail-value">{farmerIns.insuredArea} acres</span></div>
                <div className="detail-row"><span className="detail-label">Status</span><span className="detail-value"><StatusBadge status={farmerIns.status} /></span></div>
              </>
            ) : (
              <p style={{ color: "var(--text-muted)" }}>No insurance record linked.</p>
            )}
          </div>
        </div>

        {/* Discrepancy Details */}
        <div className="detail-section">
          <div className="detail-section-header">
            <AlertTriangle size={18} />
            Discrepancy Details
          </div>
          <div className="detail-section-body">
            <div className="detail-row"><span className="detail-label">Issue Type</span><span className="detail-value">{ticket.issueType}</span></div>
            <div className="detail-row"><span className="detail-label">Description</span><span className="detail-value" style={{ textAlign: "left", maxWidth: "300px" }}>{ticket.description}</span></div>
            <div className="detail-row"><span className="detail-label">Date Raised</span><span className="detail-value">{ticket.dateRaised}</span></div>
            <div className="detail-row"><span className="detail-label">Priority</span><span className="detail-value"><PriorityBadge priority={ticket.priority} /></span></div>
            <div className="detail-row"><span className="detail-label">Status</span><span className="detail-value"><StatusBadge status={ticket.status} /></span></div>
          </div>
        </div>

        {/* Verification Info */}
        <div className="detail-section">
          <div className="detail-section-header">
            <ClipboardCheck size={18} />
            Verification Details
          </div>
          <div className="detail-section-body">
            <div className="detail-row">
              <span className="detail-label">Assigned Agent</span>
              <span className="detail-value">{assignedAgent?.name || "Not Assigned"}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Verification Status</span>
              <span className="detail-value"><StatusBadge status={ticket.status} /></span>
            </div>
            {verification && (
              <>
                <div className="detail-row"><span className="detail-label">Verification Date</span><span className="detail-value">{verification.verificationDate}</span></div>
                <div className="detail-row"><span className="detail-label">Damage Type</span><span className="detail-value">{verification.damageType}</span></div>
                <div className="detail-row"><span className="detail-label">Damage Level</span><span className="detail-value">{verification.damageLevel}</span></div>
                <div className="detail-row"><span className="detail-label">Remarks</span><span className="detail-value" style={{ textAlign: "left", maxWidth: "300px" }}>{verification.remarks}</span></div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ marginTop: "24px", display: "flex", gap: "12px" }}>
        {ticket.status === "New" && (
          <button className="btn btn-primary" onClick={() => setShowAssignModal(true)}>
            <UserPlus size={18} />
            Assign Field Agent
          </button>
        )}
        {(ticket.status === "Assigned" || ticket.status === "Under Verification") && (
          <button
            className="btn btn-primary"
            onClick={() => navigate(`/admin/verification/${ticket.ticketId}`)}
          >
            <ClipboardCheck size={18} />
            Open Verification
          </button>
        )}
        {ticket.status === "Resolved" && verification && (
          <button
            className="btn btn-outline"
            onClick={() => navigate(`/admin/verification/${ticket.ticketId}/result`)}
          >
            View Verification Report
          </button>
        )}
      </div>

      {/* Assign Agent Modal */}
      <Modal
        isOpen={showAssignModal}
        onClose={() => { setShowAssignModal(false); setSelectedAgent(null); }}
        title="Assign Field Agent"
        footer={
          <>
            <button className="btn btn-secondary" onClick={() => { setShowAssignModal(false); setSelectedAgent(null); }}>
              Cancel
            </button>
            <button
              className="btn btn-primary"
              disabled={!selectedAgent}
              onClick={handleAssign}
              style={{ opacity: selectedAgent ? 1 : 0.5 }}
            >
              Confirm Assignment
            </button>
          </>
        }
      >
        <p style={{ marginBottom: "16px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
          Select an available field agent to assign to ticket <strong>{ticket.ticketId}</strong>:
        </p>
        <ul className="agent-list">
          {agents.map((agent) => {
            const isAvailable = agent.availability === "Available";
            return (
              <li
                key={agent.agentId}
                className={`agent-list-item ${selectedAgent === agent.agentId ? "selected" : ""} ${!isAvailable ? "disabled" : ""}`}
                onClick={() => isAvailable && setSelectedAgent(agent.agentId)}
              >
                <div className="agent-avatar">
                  {agent.name.charAt(0)}
                </div>
                <div className="agent-info">
                  <h4>{agent.name}</h4>
                  <p>{agent.assignedArea}</p>
                  <p>
                    <StatusBadge status={agent.availability} /> — {agent.completedVerifications} completed
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Modal>
    </div>
  );
}
