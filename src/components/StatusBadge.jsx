const STATUS_COLORS = {
  OPEN: "#2563eb",
  ASSIGNED: "#7c3aed",
  IN_PROGRESS: "#d97706",
  RESOLVED: "#16a34a",
  CLOSED: "#475569",
};

export default function StatusBadge({ status }) {
  return (
    <span
      style={{
        backgroundColor: STATUS_COLORS[status] || "#64748b",
        color: "#fff",
        padding: "0.2rem 0.6rem",
        borderRadius: "12px",
        fontSize: "0.75rem",
        fontWeight: 600,
      }}
    >
      {status}
    </span>
  );
}



