import { useApp } from "../../context/AppContext";
import StatusBadge from "../../components/common/StatusBadge";

export default function AgentsList() {
  const { agents } = useApp();

  return (
    <div>
      <div className="page-header">
        <h2>Field Agents</h2>
        <p>Manage field verification agents and their assignments</p>
      </div>

      <div className="card">
        <div className="card-body">
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Agent ID</th>
                  <th>Agent Name</th>
                  <th>Assigned Area</th>
                  <th>Phone</th>
                  <th>Availability</th>
                  <th>Assigned Tickets</th>
                  <th>Completed Verifications</th>
                </tr>
              </thead>
              <tbody>
                {agents.map((agent) => (
                  <tr key={agent.agentId}>
                    <td><strong>{agent.agentId}</strong></td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div className="agent-avatar" style={{ width: "32px", height: "32px", fontSize: "0.75rem" }}>
                          {agent.name.charAt(0)}
                        </div>
                        {agent.name}
                      </div>
                    </td>
                    <td>{agent.assignedArea}</td>
                    <td>{agent.phone}</td>
                    <td><StatusBadge status={agent.availability} /></td>
                    <td>{agent.assignedTickets}</td>
                    <td>{agent.completedVerifications}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
