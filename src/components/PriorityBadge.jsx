
const PRIORITY_COLORS = {
  LOW: "#64748b",
  MEDIUM: "#0284c7",
  HIGH: "#ea580c",
  CRITICAL: "#dc2626",
};

export default function PriorityBadge({ priority }) {
  return (
    <span
      style={{
        backgroundColor: PRIORITY_COLORS[priority] || "#64748b",
        color: "#fff",
        padding: "0.2rem 0.6rem",
        borderRadius: "12px",
        fontSize: "0.75rem",
        fontWeight: 600,
      }}
    >
      {priority}
    </span>
  );
}