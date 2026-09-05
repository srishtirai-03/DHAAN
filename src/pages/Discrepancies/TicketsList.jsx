import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";
import { useApp } from "../../context/AppContext";
import SearchBar from "../../components/common/SearchBar";
import StatusBadge, { PriorityBadge } from "../../components/common/StatusBadge";

export default function TicketsList() {
  const { tickets, farmers, agents } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const enriched = useMemo(() => {
    return tickets.map((t) => {
      const farmer = farmers.find((f) => f.farmerId === t.farmerId);
      const agent = t.assignedAgentId
        ? agents.find((a) => a.agentId === t.assignedAgentId)
        : null;
      return {
        ...t,
        farmerName: farmer?.name || "Unknown",
        farmerVillage: farmer?.village || "",
        farmerCrop: farmer?.currentCrop || "",
        agentName: agent?.name || "—",
      };
    });
  }, [tickets, farmers, agents]);

  const filtered = useMemo(() => {
    return enriched.filter((t) => {
      const matchSearch =
        t.farmerName.toLowerCase().includes(search.toLowerCase()) ||
        t.farmerId.toLowerCase().includes(search.toLowerCase()) ||
        t.ticketId.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "All" || t.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [enriched, search, statusFilter]);

  return (
    <div>
      <div className="page-header">
        <h2>Discrepancies</h2>
        <p>System-raised discrepancy tickets requiring manual verification</p>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="toolbar">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by Ticket ID, Farmer ID, or Name..."
            />
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Assigned">Assigned</option>
              <option value="Under Verification">Under Verification</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Farmer ID</th>
                  <th>Farmer Name</th>
                  <th>Location</th>
                  <th>Crop</th>
                  <th>Issue</th>
                  <th>Date Raised</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assigned Agent</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="text-center" style={{ padding: "32px" }}>
                      No tickets found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((t) => (
                    <tr key={t.ticketId}>
                      <td><strong>{t.ticketId}</strong></td>
                      <td>{t.farmerId}</td>
                      <td>{t.farmerName}</td>
                      <td>{t.farmerVillage}</td>
                      <td>{t.farmerCrop}</td>
                      <td>{t.issueType}</td>
                      <td>{t.dateRaised}</td>
                      <td><PriorityBadge priority={t.priority} /></td>
                      <td><StatusBadge status={t.status} /></td>
                      <td>{t.agentName}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline"
                          onClick={() => navigate(`/admin/discrepancies/${t.ticketId}`)}
                        >
                          <Eye size={14} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
