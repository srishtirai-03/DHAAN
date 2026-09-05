import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";
import { useApp } from "../../context/AppContext";
import SearchBar from "../../components/common/SearchBar";
import StatusBadge from "../../components/common/StatusBadge";

export default function FarmersList() {
  const { farmers } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = useMemo(() => {
    return farmers.filter((f) => {
      const matchSearch =
        f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.farmerId.toLowerCase().includes(search.toLowerCase()) ||
        f.village.toLowerCase().includes(search.toLowerCase());
      const matchStatus =
        statusFilter === "All" || f.insuranceStatus === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [farmers, search, statusFilter]);

  return (
    <div>
      <div className="page-header">
        <h2>Farmers</h2>
        <p>Manage and view all registered farmer records</p>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="toolbar">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by Farmer ID, Name, or Village..."
            />
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Applied">Applied</option>
              <option value="Approved">Approved</option>
              <option value="Under Review">Under Review</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Farmer ID</th>
                  <th>Farmer Name</th>
                  <th>Village / Location</th>
                  <th>Land Area</th>
                  <th>Crop</th>
                  <th>Insurance Status</th>
                  <th>Approval Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center" style={{ padding: "32px" }}>
                      No farmers found matching your search.
                    </td>
                  </tr>
                ) : (
                  filtered.map((f) => (
                    <tr key={f.farmerId}>
                      <td><strong>{f.farmerId}</strong></td>
                      <td>{f.name}</td>
                      <td>{f.village}, {f.district}</td>
                      <td>{f.landArea} acres</td>
                      <td>{f.currentCrop}</td>
                      <td><StatusBadge status={f.insuranceStatus} /></td>
                      <td><StatusBadge status={f.approvalStatus} /></td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline"
                          onClick={() => navigate(`/admin/farmers/${f.farmerId}`)}
                        >
                          <Eye size={14} />
                          View Details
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
