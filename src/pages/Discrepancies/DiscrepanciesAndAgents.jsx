import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, UserCheck, Eye } from "lucide-react";
import { useApp } from "../../context/AppContext";
import TicketsListContent from "./TicketsListContent";
import AgentsListContent from "./AgentsListContent";

export default function DiscrepanciesAndAgents() {
  const [activeTab, setActiveTab] = useState("discrepancies");

  return (
    <div>
      <div className="page-header">
        <h2>Discrepancies & Field Agents</h2>
        <p>Manage discrepancy tickets and field verification agents</p>
      </div>

      <div className="section-tabs">
        <button
          className={`section-tab ${activeTab === "discrepancies" ? "active" : ""}`}
          onClick={() => setActiveTab("discrepancies")}
        >
          <AlertTriangle size={16} />
          <span>Discrepancies</span>
        </button>
        <button
          className={`section-tab ${activeTab === "agents" ? "active" : ""}`}
          onClick={() => setActiveTab("agents")}
        >
          <UserCheck size={16} />
          <span>Field Agents</span>
        </button>
      </div>

      <div className="section-tab-content">
        {activeTab === "discrepancies" && <TicketsListContent />}
        {activeTab === "agents" && <AgentsListContent />}
      </div>
    </div>
  );
}
