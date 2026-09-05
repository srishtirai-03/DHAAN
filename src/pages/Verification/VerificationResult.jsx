import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Camera,
  MapPin,
  MessageSquare,
  Shield,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import StatusBadge from "../../components/common/StatusBadge";
import { getCropImage } from "../../data/cropImages";

export default function VerificationResult() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const { tickets, verifications, farmers, agents } = useApp();

  const ticket = tickets.find((t) => t.ticketId === ticketId);
  const verification = verifications.find((v) => v.ticketId === ticketId);
  const farmer = ticket ? farmers.find((f) => f.farmerId === ticket.farmerId) : null;
  const agent = verification
    ? agents.find((a) => a.agentId === verification.agentId)
    : null;

  const cropName = farmer?.currentCrop || "Rice";
  const cropImg = getCropImage(cropName);

  if (!ticket || !verification) {
    return (
      <div className="empty-state">
        <h3>Verification result not found</h3>
        <p>No completed verification found for ticket: {ticketId}</p>
        <button className="btn btn-primary mt-md" onClick={() => navigate("/admin/verification")}>
          Back to Verification
        </button>
      </div>
    );
  }

  return (
    <div>
      <button className="back-link" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="page-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <h2>Verification Report — {ticket.ticketId}</h2>
          <p>Manual field verification completed by {agent?.name || "Field Agent"}</p>
        </div>
        <StatusBadge status="Resolved" />
      </div>

      {/* Result Summary Cards */}
      <div className="result-summary">
        <div className="result-item">
          <p className="result-item-label">Verification Status</p>
          <p className="result-item-value" style={{ color: "var(--success)" }}>
            <CheckCircle2 size={18} style={{ verticalAlign: "middle", marginRight: "4px" }} />
            Resolved
          </p>
        </div>
        <div className="result-item">
          <p className="result-item-label">Damage Type</p>
          <p className="result-item-value">{verification.damageType}</p>
        </div>
        <div className="result-item">
          <p className="result-item-label">Damage Level</p>
          <p className="result-item-value">{verification.damageLevel}</p>
        </div>
        <div className="result-item">
          <p className="result-item-label">Geo-tag Status</p>
          <p className="result-item-value" style={{ color: "var(--success)" }}>Verified ✓</p>
        </div>
        <div className="result-item">
          <p className="result-item-label">Verification Date</p>
          <p className="result-item-value">{verification.verificationDate}</p>
        </div>
        <div className="result-item">
          <p className="result-item-label">Verified By</p>
          <p className="result-item-value">{agent?.name || "Field Agent"}</p>
        </div>
      </div>

      <div className="detail-grid">
        {/* Farmer & Ticket Info */}
        <div className="detail-section">
          <div className="detail-section-header">
            <Shield size={18} />
            Ticket & Farmer Details
          </div>
          <div className="detail-section-body">
            <div className="detail-row"><span className="detail-label">Ticket ID</span><span className="detail-value">{ticket.ticketId}</span></div>
            <div className="detail-row"><span className="detail-label">Issue Type</span><span className="detail-value">{ticket.issueType}</span></div>
            <div className="detail-row"><span className="detail-label">Farmer</span><span className="detail-value">{farmer?.name} ({farmer?.farmerId})</span></div>
            <div className="detail-row"><span className="detail-label">Location</span><span className="detail-value">{farmer?.village}, {farmer?.district}</span></div>
            <div className="detail-row"><span className="detail-label">Current Crop</span><span className="detail-value">{cropName}</span></div>
            <div className="detail-row"><span className="detail-label">Date Raised</span><span className="detail-value">{ticket.dateRaised}</span></div>
          </div>
        </div>

        {/* Location */}
        <div className="detail-section">
          <div className="detail-section-header">
            <MapPin size={18} />
            GPS Location
          </div>
          <div className="detail-section-body">
            <div className="detail-row"><span className="detail-label">Latitude</span><span className="detail-value">{verification.gps.lat.toFixed(4)}°N</span></div>
            <div className="detail-row"><span className="detail-label">Longitude</span><span className="detail-value">{verification.gps.lng.toFixed(4)}°E</span></div>
            <div className="detail-row"><span className="detail-label">Geo-tag Status</span><span className="detail-value" style={{ color: "var(--success)" }}>Verified ✓</span></div>
          </div>
        </div>

        {/* Evidence Photos */}
        <div className="detail-section detail-full-width">
          <div className="detail-section-header">
            <Camera size={18} />
            Geo-Tagged Field Evidence — {cropName} ({verification.photos.length} photos)
          </div>
          <div className="detail-section-body">
            <div className="photo-grid">
              {verification.photos.map((photo) => (
                <div className="photo-card" key={photo.id}>
                  <div className="photo-real-image">
                    <img
                      src={photo.image || photo.url || cropImg}
                      alt={photo.caption}
                      style={{
                        width: "100%",
                        height: "180px",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                    <div className="photo-geotag-overlay">
                      <span className="geotag-badge">📍 GEO-TAGGED</span>
                    </div>
                  </div>
                  <div className="photo-info">
                    <p><strong>{photo.caption}</strong></p>
                    <p>📅 {photo.dateTime}</p>
                    <p>📍 {photo.gpsLocation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Agent Remarks */}
        <div className="detail-section detail-full-width">
          <div className="detail-section-header">
            <MessageSquare size={18} />
            Agent Remarks
          </div>
          <div className="detail-section-body">
            <p style={{ fontSize: "0.9rem", lineHeight: "1.7", color: "var(--text-primary)" }}>
              {verification.remarks}
            </p>
          </div>
        </div>
      </div>

      {/* Important Note */}
      <div
        style={{
          marginTop: "24px",
          padding: "16px 20px",
          background: "var(--primary-50)",
          border: "1px solid var(--primary-200)",
          borderRadius: "10px",
          fontSize: "0.85rem",
          color: "var(--primary-900)",
        }}
      >
        <strong>Note:</strong> This verification was completed through manual field inspection by a
        designated field agent. The outcome is a human decision based on on-site evidence and
        assessment. DHAAN does not automatically approve or reject any insurance claim.
      </div>
    </div>
  );
}
