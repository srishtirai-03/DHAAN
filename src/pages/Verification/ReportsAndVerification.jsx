import { useState } from "react";
import { ClipboardCheck, FileText } from "lucide-react";
import ReportsListContent from "./ReportsListContent";
import VerificationListContent from "./VerificationListContent";

export default function ReportsAndVerification() {
  const [activeTab, setActiveTab] = useState("verification");

  return (
    <div>
      <div className="page-header">
        <h2>Verification & Reports</h2>
        <p>Track field verifications and view completed inspection reports</p>
      </div>

      <div className="section-tabs">
        <button
          className={`section-tab ${activeTab === "verification" ? "active" : ""}`}
          onClick={() => setActiveTab("verification")}
        >
          <ClipboardCheck size={16} />
          <span>Verification</span>
        </button>
        <button
          className={`section-tab ${activeTab === "reports" ? "active" : ""}`}
          onClick={() => setActiveTab("reports")}
        >
          <FileText size={16} />
          <span>Reports</span>
        </button>
      </div>

      <div className="section-tab-content">
        {activeTab === "verification" && <VerificationListContent />}
        {activeTab === "reports" && <ReportsListContent />}
      </div>
    </div>
  );
}
