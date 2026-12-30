import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav style={{ display: "flex", gap: "1rem", padding: "1rem 2rem", background: "#1e293b", color: "#fff" }}>
            <strong style={{ marginRight: "auto" }}>Helpdesk System</strong>
            <Link to="/" style={{ color: "#e2e8f0", textDecoration: "none" }}>Dashboard</Link>
            <Link to="/tickets/new" style={{ color: "#e2e8f0", textDecoration: "none" }}>New Ticket</Link>
            <Link to="/admin" style={{ color: "#e2e8f0", textDecoration: "none" }}>Admin Panel</Link>
        </nav>
    );
}