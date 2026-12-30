
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTicket } from "../api/ticketApi";
import { getAllCategories } from "../api/categoryApi";
import { getAllUsers } from "../api/userApi";
import { unwrap, getErrorMessage } from "../api/axiosClient";
import ErrorBanner from "../components/ErrorBanner";

export default function CreateTicket() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "MEDIUM",
    categoryId: "",
    createdById: "",
  });

  useEffect(() => {
    const loadDropdowns = async () => {
      try {
        const [catRes, userRes] = await Promise.all([getAllCategories(), getAllUsers()]);
        setCategories(unwrap(catRes) || []);
        setUsers(unwrap(userRes) || []);
      } catch (err) {
        setError(getErrorMessage(err));
      }
    };
    loadDropdowns();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createTicket({
        ...form,
        categoryId: Number(form.categoryId),
        createdById: Number(form.createdById),
      });
      navigate("/");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "600px" }}>
      <h2>Create New Ticket</h2>
      <ErrorBanner message={error} onClose={() => setError("")} />

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <input
          type="text"
          placeholder="Ticket Title"
          required
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          placeholder="Describe the issue..."
          rows={4}
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
          <option value="CRITICAL">CRITICAL</option>
        </select>

        <select required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}>
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <select required value={form.createdById} onChange={(e) => setForm({ ...form, createdById: e.target.value })}>
          <option value="">Created By (User)</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
          ))}
        </select>

        <button type="submit">Submit Ticket</button>
      </form>
    </div>
  );
}