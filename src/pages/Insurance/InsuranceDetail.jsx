import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Shield, Calendar, FileText } from "lucide-react";
import { useApp } from "../../context/AppContext";
import StatusBadge from "../../components/common/StatusBadge";
import ProgressTracker from "../../components/common/ProgressTracker";

export default function InsuranceDetail() {
  const { policyId } = useParams();
  const navigate = useNavigate();
  const { insurance, farmers } = useApp();

  const ins = insurance.find((i) => i.policyId === policyId);
  const farmer = ins ? farmers.find((f) => f.farmerId === ins.farmerId) : null;

  if (!ins) {
    return (
      <div className="empty-state">
        <h3>Insurance record not found</h3>
        <p>No record found for Policy ID: {policyId}</p>
        <button className="btn btn-primary mt-md" onClick={() => navigate("/admin/insurance")}>
          Back to Insurance
        </button>
      </div>
    );
  }

  return (
    <div>
      <button className="back-link" onClick={() => navigate("/admin/insurance")}>
        <ArrowLeft size={16} />
        Back to Insurance
      </button>

      <div className="page-header">
        <h2>Insurance Details — {ins.policyId}</h2>
        <p>{farmer?.name} ({ins.farmerId}) — {ins.scheme}</p>
      </div>

      {/* Progress Tracker */}
      <div className="card mb-lg">
        <div className="card-header">
          <span>Approval & Progress Tracker</span>
          <StatusBadge status={ins.status} />
        </div>
        <div className="card-body">
          <ProgressTracker currentStage={ins.currentStage} />
        </div>
      </div>

      <div className="detail-grid">
        {/* Policy Details */}
        <div className="detail-section">
          <div className="detail-section-header">
            <Shield size={18} />
            Policy Details
          </div>
          <div className="detail-section-body">
            <div className="detail-row"><span className="detail-label">Policy ID</span><span className="detail-value">{ins.policyId}</span></div>
            <div className="detail-row"><span className="detail-label">Scheme</span><span className="detail-value">{ins.scheme}</span></div>
            <div className="detail-row"><span className="detail-label">Insured Crop</span><span className="detail-value">{ins.insuredCrop}</span></div>
            <div className="detail-row"><span className="detail-label">Insured Area</span><span className="detail-value">{ins.insuredArea} acres</span></div>
            <div className="detail-row"><span className="detail-label">Insurance Status</span><span className="detail-value"><StatusBadge status={ins.status} /></span></div>
            <div className="detail-row"><span className="detail-label">Policy Status</span><span className="detail-value">{ins.policyStatus}</span></div>
          </div>
        </div>

        {/* Dates & Status */}
        <div className="detail-section">
          <div className="detail-section-header">
            <Calendar size={18} />
            Dates & Status
          </div>
          <div className="detail-section-body">
            <div className="detail-row"><span className="detail-label">Application Date</span><span className="detail-value">{ins.applicationDate}</span></div>
            <div className="detail-row"><span className="detail-label">Current Status</span><span className="detail-value"><StatusBadge status={ins.status} /></span></div>
            <div className="detail-row"><span className="detail-label">Approval Date</span><span className="detail-value">{ins.approvalDate || "Pending"}</span></div>
            <div className="detail-row"><span className="detail-label">Policy Activation</span><span className="detail-value">{ins.policyStatus === "Active" ? "Activated" : "Not Yet Activated"}</span></div>
          </div>
        </div>

        {/* Farmer Info */}
        {farmer && (
          <div className="detail-section detail-full-width">
            <div className="detail-section-header">
              <FileText size={18} />
              Farmer Information
            </div>
            <div className="detail-section-body" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 32px" }}>
              <div className="detail-row"><span className="detail-label">Farmer ID</span><span className="detail-value">{farmer.farmerId}</span></div>
              <div className="detail-row"><span className="detail-label">Name</span><span className="detail-value">{farmer.name}</span></div>
              <div className="detail-row"><span className="detail-label">Village</span><span className="detail-value">{farmer.village}</span></div>
              <div className="detail-row"><span className="detail-label">District</span><span className="detail-value">{farmer.district}</span></div>
              <div className="detail-row"><span className="detail-label">Contact</span><span className="detail-value">{farmer.contact}</span></div>
              <div className="detail-row"><span className="detail-label">Current Crop</span><span className="detail-value">{farmer.currentCrop}</span></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
