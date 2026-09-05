import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";
import { useApp } from "../../context/AppContext";
import SearchBar from "../../components/common/SearchBar";
import StatusBadge from "../../components/common/StatusBadge";

export default function InsuranceList() {
  const { insurance, farmers } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const enriched = useMemo(() => {
    return insurance.map((ins) => {
      const farmer = farmers.find((f) => f.farmerId === ins.farmerId);
      return { ...ins, farmerName: farmer?.name || "Unknown" };
    });
  }, [insurance, farmers]);

  const filtered = useMemo(() => {
    return enriched.filter((ins) => {
      const matchSearch =
        ins.farmerName.toLowerCase().includes(search.toLowerCase()) ||
        ins.farmerId.toLowerCase().includes(search.toLowerCase()) ||
        ins.policyId.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "All" || ins.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [enriched, search, statusFilter]);

  return (
    <div>
      <div className="page-header">
        <h2>Insurance</h2>
        <p>View and manage PMFBY insurance applications and policies</p>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="toolbar">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by Farmer ID, Name, or Policy ID..."
            />
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Applied">Applied</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Farmer ID</th>
                  <th>Farmer Name</th>
                  <th>Insurance Scheme</th>
                  <th>Crop</th>
                  <th>Application Date</th>
                  <th>Policy ID</th>
                  <th>Insurance Status</th>
                  <th>Approval Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="text-center" style={{ padding: "32px" }}>
                      No insurance records found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((ins) => (
                    <tr key={ins.policyId}>
                      <td><strong>{ins.farmerId}</strong></td>
                      <td>{ins.farmerName}</td>
                      <td>{ins.scheme}</td>
                      <td>{ins.insuredCrop}</td>
                      <td>{ins.applicationDate}</td>
                      <td>{ins.policyId}</td>
                      <td><StatusBadge status={ins.status} /></td>
                      <td><StatusBadge status={ins.policyStatus === "Active" ? "Approved" : ins.policyStatus} /></td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline"
                          onClick={() => navigate(`/admin/insurance/${ins.policyId}`)}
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
