import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getTicketById, updateTicketStatus, assignTicket } from "../api/ticketApi";
import { getCommentsByTicket, addComment, deleteComment } from "../api/commentApi";
import { getAllUsers } from "../api/userApi";
import { unwrap, getErrorMessage } from "../api/axiosClient";
import StatusBadge from "../components/StatusBadge";
import PriorityBadge from "../components/PriorityBadge";
import ErrorBanner from "../components/ErrorBanner";

export default function TicketDetail() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [comments, setComments] = useState([]);
  const [users, setUsers] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [commentUserId, setCommentUserId] = useState("");
  const [selectedAgentId, setSelectedAgentId] = useState("");
  const [error, setError] = useState("");

  const loadData = async () => {
    setError("");
    try {
      const [tRes, cRes, uRes] = await Promise.all([
        getTicketById(id),
        getCommentsByTicket(id),
        getAllUsers(),
      ]);
      const tData = unwrap(tRes);
      setTicket(tData);
      setSelectedAgentId(tData?.assignedToId || "");
      setComments(unwrap(cRes) || []);
      setUsers(unwrap(uRes) || []);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleStatusChange = async (status) => {
    try {
      await updateTicketStatus(id, status);
      loadData();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleAssign = async () => {
    if (!selectedAgentId) return;
    try {
      await assignTicket(id, Number(selectedAgentId));
      loadData();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    try {
      await addComment(id, { comment: newComment, userId: Number(commentUserId) });
      setNewComment("");
      loadData();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await deleteComment(commentId);
      loadData();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  if (!ticket) return <div style={{ padding: "2rem" }}>Loading ticket...</div>;

  return (
    <div style={{ padding: "2rem", maxWidth: "800px" }}>
      <ErrorBanner message={error} onClose={() => setError("")} />

      <h2>#{ticket.id} — {ticket.title}</h2>
      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem" }}>
        <PriorityBadge priority={ticket.priority} />
        <StatusBadge status={ticket.status} />
      </div>
      <p>{ticket.description}</p>

      <div style={{ display: "flex", gap: "1rem", margin: "1.5rem 0", flexWrap: "wrap" }}>
        <div>
          <label>Status: </label>
          <select value={ticket.status} onChange={(e) => handleStatusChange(e.target.value)}>
            <option value="OPEN">OPEN</option>
            <option value="ASSIGNED">ASSIGNED</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="RESOLVED">RESOLVED</option>
            <option value="CLOSED">CLOSED</option>
          </select>
        </div>

        <div>
          <label>Assign Agent: </label>
          <select value={selectedAgentId} onChange={(e) => setSelectedAgentId(e.target.value)}>
            <option value="">Select Agent</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
            ))}
          </select>
          <button onClick={handleAssign} style={{ marginLeft: "0.5rem" }}>Assign</button>
        </div>
      </div>

      <hr />
      <h3>Comments ({comments.length})</h3>
      {comments.map((c) => (
        <div key={c.id} style={{ border: "1px solid #cbd5e1", padding: "0.75rem", borderRadius: "6px", marginBottom: "0.5rem" }}>
          <p style={{ margin: "0 0 0.25rem 0" }}>{c.comment}</p>
          <small>User ID: {c.userId} | {c.createdAt}</small>
          <button onClick={() => handleDeleteComment(c.id)} style={{ float: "right" }}>Delete</button>
        </div>
      ))}

      <form onSubmit={handleAddComment} style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "1rem" }}>
        <select required value={commentUserId} onChange={(e) => setCommentUserId(e.target.value)}>
          <option value="">Select User</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>
        <textarea required rows={3} placeholder="Write a comment..." value={newComment} onChange={(e) => setNewComment(e.target.value)} />
        <button type="submit">Post Comment</button>
      </form>
    </div>
  );
}