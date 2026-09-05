import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  MapPin,
  Sprout,
  Activity,
  Shield,
  History,
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import StatusBadge from "../../components/common/StatusBadge";

export default function FarmerDetails() {
  const { farmerId } = useParams();
  const navigate = useNavigate();
  const { farmers, insurance, trackRecords } = useApp();

  const farmer = farmers.find((f) => f.farmerId === farmerId);
  const farmerInsurance = insurance.find((i) => i.farmerId === farmerId);
  const farmerTrack = trackRecords.filter((t) => t.farmerId === farmerId);

  if (!farmer) {
    return (
      <div className="empty-state">
        <h3>Farmer not found</h3>
        <p>No farmer record found for ID: {farmerId}</p>
        <button className="btn btn-primary mt-md" onClick={() => navigate("/admin/farmers")}>
          Back to Farmers
        </button>
      </div>
    );
  }

  const cropMatch = farmer.currentCrop === farmer.insuredCrop;

  return (
    <div>
      <button className="back-link" onClick={() => navigate("/admin/farmers")}>
        <ArrowLeft size={16} />
        Back to Farmers
      </button>

      <div className="page-header">
        <h2>{farmer.name}</h2>
        <p>Farmer ID: {farmer.farmerId} — {farmer.village}, {farmer.district}</p>
      </div>

      <div className="detail-grid">
        {/* 1. Farmer Information */}
        <div className="detail-section">
          <div className="detail-section-header">
            <User size={18} />
            Farmer Information
          </div>
          <div className="detail-section-body">
            <div className="detail-row"><span className="detail-label">Farmer ID</span><span className="detail-value">{farmer.farmerId}</span></div>
            <div className="detail-row"><span className="detail-label">Name</span><span className="detail-value">{farmer.name}</span></div>
            <div className="detail-row"><span className="detail-label">Village</span><span className="detail-value">{farmer.village}</span></div>
            <div className="detail-row"><span className="detail-label">District</span><span className="detail-value">{farmer.district}</span></div>
            <div className="detail-row"><span className="detail-label">State</span><span className="detail-value">{farmer.state}</span></div>
            <div className="detail-row"><span className="detail-label">Contact</span><span className="detail-value">{farmer.contact}</span></div>
            <div className="detail-row"><span className="detail-label">Registration Date</span><span className="detail-value">{farmer.registrationDate}</span></div>
          </div>
        </div>

        {/* 2. Land Details */}
        <div className="detail-section">
          <div className="detail-section-header">
            <MapPin size={18} />
            Land Details
          </div>
          <div className="detail-section-body">
            <div className="detail-row"><span className="detail-label">Land Number</span><span className="detail-value">{farmer.landNumber}</span></div>
            <div className="detail-row"><span className="detail-label">Land ID</span><span className="detail-value">{farmer.landId}</span></div>
            <div className="detail-row"><span className="detail-label">Land Area</span><span className="detail-value">{farmer.landArea} acres</span></div>
            <div className="detail-row"><span className="detail-label">Land Location</span><span className="detail-value">{farmer.landLocation}</span></div>
            <div className="detail-row"><span className="detail-label">Cultivated Area</span><span className="detail-value">{farmer.cultivatedArea} acres</span></div>
          </div>
        </div>

        {/* 3. Crop Details */}
        <div className="detail-section">
          <div className="detail-section-header">
            <Sprout size={18} />
            Crop Details
          </div>
          <div className="detail-section-body">
            <div className="detail-row">
              <span className="detail-label">Current Crop</span>
              <span className={`detail-value ${!cropMatch ? "crop-mismatch" : "crop-match"}`}>{farmer.currentCrop}</span>
            </div>
            <div className="detail-row"><span className="detail-label">Crop Season</span><span className="detail-value">{farmer.cropSeason}</span></div>
            <div className="detail-row">
              <span className="detail-label">Insured Crop</span>
              <span className={`detail-value ${!cropMatch ? "crop-mismatch" : "crop-match"}`}>{farmer.insuredCrop}</span>
            </div>
            <div className="detail-row"><span className="detail-label">Crop Area</span><span className="detail-value">{farmer.cropArea} acres</span></div>
            {!cropMatch && (
              <div style={{ marginTop: "8px", padding: "8px 12px", background: "var(--error-bg)", borderRadius: "6px", fontSize: "0.8rem", color: "var(--error)" }}>
                ⚠ Current crop does not match insured crop — discrepancy detected
              </div>
            )}
          </div>
        </div>

        {/* 4. Current Situation */}
        <div className="detail-section">
          <div className="detail-section-header">
            <Activity size={18} />
            Current Situation
          </div>
          <div className="detail-section-body">
            <div className="detail-row"><span className="detail-label">Current Crop Status</span><span className="detail-value">{farmer.currentCropStatus}</span></div>
            <div className="detail-row"><span className="detail-label">Insurance Status</span><span className="detail-value"><StatusBadge status={farmer.insuranceStatus} /></span></div>
            <div className="detail-row"><span className="detail-label">Application Stage</span><span className="detail-value">{farmerInsurance ? farmerInsurance.status : "N/A"}</span></div>
            <div className="detail-row"><span className="detail-label">Approval Status</span><span className="detail-value"><StatusBadge status={farmer.approvalStatus} /></span></div>
          </div>
        </div>

        {/* 5. Insurance Information */}
        <div className="detail-section">
          <div className="detail-section-header">
            <Shield size={18} />
            Insurance Information
          </div>
          <div className="detail-section-body">
            <div className="detail-row"><span className="detail-label">Scheme</span><span className="detail-value">{farmerInsurance?.scheme || "PMFBY"}</span></div>
            <div className="detail-row"><span className="detail-label">Policy / Application ID</span><span className="detail-value">{farmerInsurance?.policyId || "N/A"}</span></div>
            <div className="detail-row"><span className="detail-label">Insured Crop</span><span className="detail-value">{farmerInsurance?.insuredCrop || "N/A"}</span></div>
            <div className="detail-row"><span className="detail-label">Insured Area</span><span className="detail-value">{farmerInsurance?.insuredArea ? `${farmerInsurance.insuredArea} acres` : "N/A"}</span></div>
            <div className="detail-row"><span className="detail-label">Application Date</span><span className="detail-value">{farmerInsurance?.applicationDate || "N/A"}</span></div>
            <div className="detail-row"><span className="detail-label">Insurance Status</span><span className="detail-value"><StatusBadge status={farmerInsurance?.status || "N/A"} /></span></div>
            <div className="detail-row"><span className="detail-label">Policy Status</span><span className="detail-value">{farmerInsurance?.policyStatus || "N/A"}</span></div>
          </div>
        </div>

        {/* 6. Previous Track Record */}
        <div className="detail-section">
          <div className="detail-section-header">
            <History size={18} />
            Previous Track Record
          </div>
          <div className="detail-section-body">
            {farmerTrack.length === 0 ? (
              <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>No previous records available.</p>
            ) : (
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Crop</th>
                      <th>Insurance Status</th>
                      <th>Claim Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {farmerTrack.map((tr, idx) => (
                      <tr key={idx}>
                        <td>{tr.year}</td>
                        <td>{tr.crop}</td>
                        <td><StatusBadge status={tr.insuranceStatus} /></td>
                        <td>{tr.claimStatus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
