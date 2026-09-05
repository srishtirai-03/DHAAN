import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  MapPin,
  Sprout,
  Camera,
  Upload,
  AlertTriangle,
  Send,
  Navigation,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import { getCropImage, generateGeoTaggedPhotos } from "../../data/cropImages";

// Mock GPS coordinates for farmers
const mockGPS = {
  "FMR-001": { lat: 25.3176, lng: 82.9739 },
  "FMR-002": { lat: 25.6093, lng: 85.1376 },
  "FMR-003": { lat: 26.8467, lng: 80.9462 },
  "FMR-004": { lat: 26.9124, lng: 75.7873 },
  "FMR-005": { lat: 23.2599, lng: 77.4126 },
  "FMR-006": { lat: 23.0225, lng: 72.5714 },
  "FMR-007": { lat: 17.3850, lng: 78.4867 },
  "FMR-008": { lat: 24.5854, lng: 73.7125 },
  "FMR-009": { lat: 26.9124, lng: 81.1784 },
  "FMR-010": { lat: 10.7870, lng: 79.1378 },
};

export default function FieldVerification() {
  const { ticketId } = useParams();
  const navigate = useNavigate();
  const { tickets, farmers, startVerification, submitVerification } = useApp();

  const ticket = tickets.find((t) => t.ticketId === ticketId);
  const farmer = ticket ? farmers.find((f) => f.farmerId === ticket.farmerId) : null;

  const gps = farmer ? mockGPS[farmer.farmerId] || { lat: 25.0, lng: 80.0 } : { lat: 25.0, lng: 80.0 };
  const cropName = farmer?.currentCrop || "Rice";

  const [photos, setPhotos] = useState(() =>
    farmer
      ? generateGeoTaggedPhotos(cropName, gps, farmer.farmerId)
      : []
  );
  const [damageType, setDamageType] = useState("");
  const [damageLevel, setDamageLevel] = useState("");
  const [remarks, setRemarks] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (ticket && ticket.status === "Assigned") {
      startVerification(ticketId);
    }
  }, [ticket, ticketId, startVerification]);

  if (!ticket || ticket.status === "New") {
    return (
      <div className="empty-state">
        <h3>Verification not available</h3>
        <p>This ticket has not been assigned to a field agent yet.</p>
        <button className="btn btn-primary mt-md" onClick={() => navigate("/admin/verification")}>
          Back to Verification
        </button>
      </div>
    );
  }

  if (ticket.status === "Resolved") {
    navigate(`/admin/verification/${ticketId}/result`, { replace: true });
    return null;
  }

  const handleAddPhoto = () => {
    const newPhoto = {
      id: `added-${photos.length + 1}`,
      image: getCropImage(cropName),
      caption: `${cropName} field photo ${photos.length + 1}`,
      dateTime: new Date().toLocaleString("en-IN"),
      gpsLocation: `${(gps.lat + Math.random() * 0.001).toFixed(4)}°N, ${(gps.lng + Math.random() * 0.001).toFixed(4)}°E`,
    };
    setPhotos([...photos, newPhoto]);
  };

  const handleSubmit = () => {
    if (!damageType || !damageLevel || !remarks.trim()) {
      alert("Please fill in all fields before submitting.");
      return;
    }

    const verification = {
      agentId: ticket.assignedAgentId,
      farmerId: ticket.farmerId,
      gps,
      photos: photos.map((p) => ({
        ...p,
        url: p.image || "",
      })),
      damageType,
      damageLevel,
      remarks,
      verificationDate: new Date().toISOString().split("T")[0],
    };

    submitVerification(ticketId, verification);
    setSubmitted(true);
    setTimeout(() => {
      navigate(`/admin/verification/${ticketId}/result`);
    }, 500);
  };

  return (
    <div>
      <button className="back-link" onClick={() => navigate("/admin/verification")}>
        <ArrowLeft size={16} />
        Back to Verification
      </button>

      <div className="page-header">
        <h2>Field Verification — {ticket.ticketId}</h2>
        <p>Manual field verification for {ticket.issueType}</p>
      </div>

      <div className="detail-grid">
        {/* Farmer Information */}
        {farmer && (
          <div className="detail-section">
            <div className="detail-section-header">
              <User size={18} />
              Farmer Information
            </div>
            <div className="detail-section-body">
              <div className="detail-row"><span className="detail-label">Farmer ID</span><span className="detail-value">{farmer.farmerId}</span></div>
              <div className="detail-row"><span className="detail-label">Name</span><span className="detail-value">{farmer.name}</span></div>
              <div className="detail-row"><span className="detail-label">Location</span><span className="detail-value">{farmer.village}, {farmer.district}</span></div>
              <div className="detail-row"><span className="detail-label">Contact</span><span className="detail-value">{farmer.contact}</span></div>
            </div>
          </div>
        )}

        {/* Field Information */}
        <div className="detail-section">
          <div className="detail-section-header">
            <Sprout size={18} />
            Field Information
          </div>
          <div className="detail-section-body">
            <div className="detail-row"><span className="detail-label">Land Number</span><span className="detail-value">{farmer?.landNumber}</span></div>
            <div className="detail-row"><span className="detail-label">Land Area</span><span className="detail-value">{farmer?.landArea} acres</span></div>
            <div className="detail-row"><span className="detail-label">Current Crop</span><span className="detail-value">{farmer?.currentCrop}</span></div>
            <div className="detail-row"><span className="detail-label">Insured Crop</span><span className="detail-value">{farmer?.insuredCrop}</span></div>
            {farmer?.currentCrop !== farmer?.insuredCrop && (
              <div style={{ marginTop: "8px", padding: "8px 12px", background: "var(--error-bg)", borderRadius: "6px", fontSize: "0.8rem", color: "var(--error)" }}>
                ⚠ Crop mismatch detected — current crop differs from insured crop
              </div>
            )}
          </div>
        </div>

        {/* Location / GPS */}
        <div className="detail-section detail-full-width">
          <div className="detail-section-header">
            <MapPin size={18} />
            Location — GPS / Geo-tag
          </div>
          <div className="detail-section-body">
            <div className="location-display">
              <div className="location-map-placeholder">
                <Navigation size={32} />
                <p style={{ fontWeight: 600, marginTop: "8px" }}>Field Location</p>
                <p style={{ fontSize: "0.85rem" }}>{farmer?.landLocation}</p>
              </div>
              <div className="location-coords">
                <div><span>Latitude: </span><strong>{gps.lat.toFixed(4)}°N</strong></div>
                <div><span>Longitude: </span><strong>{gps.lng.toFixed(4)}°E</strong></div>
              </div>
            </div>
          </div>
        </div>

        {/* Geo-Tagged Photo Evidence */}
        <div className="detail-section detail-full-width">
          <div className="detail-section-header">
            <Camera size={18} />
            Geo-Tagged Field Evidence — {cropName}
          </div>
          <div className="detail-section-body">
            <div className="upload-area" onClick={handleAddPhoto}>
              <Upload size={32} />
              <p><strong>Click to upload</strong> field photographs</p>
              <p style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Photos will be automatically geo-tagged with GPS coordinates</p>
            </div>

            {photos.length > 0 && (
              <div className="photo-grid">
                {photos.map((photo) => (
                  <div className="photo-card" key={photo.id}>
                    <div className="photo-real-image">
                      <img
                        src={photo.image}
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
            )}
          </div>
        </div>

        {/* Damage Check */}
        <div className="detail-section detail-full-width">
          <div className="detail-section-header">
            <AlertTriangle size={18} />
            Damage Check
          </div>
          <div className="detail-section-body">
            <div className="form-grid">
              <div className="form-group">
                <label>Damage Type</label>
                <select
                  className="form-input"
                  value={damageType}
                  onChange={(e) => setDamageType(e.target.value)}
                >
                  <option value="">Select Damage Type</option>
                  <option value="Flood">Flood</option>
                  <option value="Drought">Drought</option>
                  <option value="Pest">Pest</option>
                  <option value="Disease">Disease</option>
                  <option value="Storm">Storm</option>
                  <option value="None">None (No Damage)</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Damage Level</label>
                <select
                  className="form-input"
                  value={damageLevel}
                  onChange={(e) => setDamageLevel(e.target.value)}
                >
                  <option value="">Select Damage Level</option>
                  <option value="No Damage">No Damage</option>
                  <option value="Low">Low</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Severe">Severe</option>
                </select>
              </div>

              <div className="form-group form-group-full">
                <label>Agent Remarks</label>
                <textarea
                  className="form-input"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Approximately 40% of the crop area appears damaged. Field evidence collected and location verified."
                  rows={4}
                />
              </div>
            </div>

            <div style={{ marginTop: "24px", display: "flex", justifyContent: "flex-end" }}>
              <button
                className="btn btn-primary"
                onClick={handleSubmit}
                disabled={submitted}
                style={{ opacity: submitted ? 0.5 : 1 }}
              >
                <Send size={18} />
                {submitted ? "Submitting..." : "Submit Verification"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
