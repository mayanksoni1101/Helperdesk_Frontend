import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { unwrap, getErrorMessage } from "../api/axiosClient";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";
import ErrorBanner from "../components/ErrorBanner";
import { getAllTickets, filterTickets, deleteTicket } from "../api/ticketApi";

export default function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [page, setPage] = useState(0);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadTickets = async () => {
    setLoading(true);
    setError("");
    try {
      let res;
      if (statusFilter || priorityFilter) {
        const params = {};
        if (statusFilter) params.status = statusFilter;
        if (priorityFilter) params.priority = priorityFilter;
        res = await filterTickets(params);
      } else {
        res = await getAllTickets({ page, size: 10 });
      }

      const data = unwrap(res);
      const list = Array.isArray(data) ? data : data?.content || [];
      setTickets(list);
    } catch (err) {
      console.error("Failed to fetch tickets:", err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, [page, statusFilter, priorityFilter]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this ticket?")) return;
    try {
      await deleteTicket(id);
      loadTickets();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  // Summary counts from loaded tickets
  const openCount = tickets.filter((t) => t.status === "OPEN").length;
  const inProgressCount = tickets.filter((t) => t.status === "IN_PROGRESS").length;
  const resolvedCount = tickets.filter((t) => t.status === "RESOLVED" || t.status === "CLOSED").length;

  return (
    <div className="container">
      <h2>Tickets Dashboard</h2>
      <ErrorBanner message={error} onClose={() => setError("")} />

      <div className="stats-grid">
        <div className="stat-card">
          <span>Showing</span>
          <h3>{tickets.length}</h3>
        </div>
        <div className="stat-card">
          <span>Open</span>
          <h3>{openCount}</h3>
        </div>
        <div className="stat-card">
          <span>In Progress</span>
          <h3>{inProgressCount}</h3>
        </div>
        <div className="stat-card">
          <span>Resolved / Closed</span>
          <h3>{resolvedCount}</h3>
        </div>
      </div>

      <div className="filters">
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}>
          <option value="">All Statuses</option>
          <option value="OPEN">OPEN</option>
          <option value="ASSIGNED">ASSIGNED</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="RESOLVED">RESOLVED</option>
          <option value="CLOSED">CLOSED</option>
        </select>

        <select value={priorityFilter} onChange={(e) => { setPriorityFilter(e.target.value); setPage(0); }}>
          <option value="">All Priorities</option>
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
          <option value="CRITICAL">CRITICAL</option>
        </select>
      </div>

      <div className="card">
        {loading ? (
          <p style={{ padding: "1.5rem" }}>Loading tickets...</p>
        ) : tickets.length === 0 ? (
          <p style={{ padding: "1.5rem", color: "#64748b" }}>
            No tickets found. Open <strong>Admin Panel</strong> to add a Team, Category, and User, then click <strong>New Ticket</strong>.
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Created By</th>
                <th>Assigned To</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((t) => (
                <tr key={t.id}>
                  <td>#{t.id}</td>
                  <td><Link to={`/tickets/${t.id}`}>{t.title}</Link></td>
                  <td><PriorityBadge priority={t.priority} /></td>
                  <td><StatusBadge status={t.status} /></td>
                  <td>{t.createdById ?? "-"}</td>
                  <td>{t.assignedToId ?? "Unassigned"}</td>
                  <td>
                    <Link to={`/tickets/${t.id}`} style={{ marginRight: "0.75rem" }}>View</Link>
                    <button className="danger" onClick={() => handleDelete(t.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div style={{ marginTop: "1rem", display: "flex", gap: "0.75rem", alignItems: "center" }}>
        <button disabled={page === 0} onClick={() => setPage((p) => p - 1)}>Previous</button>
        <span>Page {page + 1}</span>
        <button onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </div>
  );
}