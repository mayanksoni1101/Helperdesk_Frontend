export default function ErrorBanner({ message, onClose }) {
  if (!message) return null;
  return (
    <div style={{ background: "#fee2e2", color: "#991b1b", padding: "0.75rem 1rem", borderRadius: "6px", marginBottom: "1rem", display: "flex", justifyContent: "space-between" }}>
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} style={{ background: "none", border: "none", color: "#991b1b", cursor: "pointer", fontWeight: "bold" }}>
          ×
        </button>
      )}
    </div>
  );
}