import { useEffect, useState } from "react";
import { getAllUsers, createUser, deleteUser } from "../api/userApi";
import { getAllTeams, createTeam, deleteTeam } from "../api/teamApi";
import { getAllCategories, createCategory, deleteCategory } from "../api/categoryApi";
import { unwrap, getErrorMessage } from "../api/axiosClient";
import ErrorBanner from "../components/ErrorBanner";

export default function AdminPanel() {
  const [tab, setTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");

  const [userForm, setUserForm] = useState({ name: "", email: "", role: "EMPLOYEE", teamId: "" });
  const [teamForm, setTeamForm] = useState({ name: "", description: "" });
  const [catForm, setCatForm] = useState({ name: "", description: "" });

  const loadAll = async () => {
    try {
      const [uRes, tRes, cRes] = await Promise.all([getAllUsers(), getAllTeams(), getAllCategories()]);
      setUsers(unwrap(uRes) || []);
      setTeams(unwrap(tRes) || []);
      setCategories(unwrap(cRes) || []);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await createUser({
        ...userForm,
        teamId: userForm.teamId ? Number(userForm.teamId) : null,
      });
      setUserForm({ name: "", email: "", role: "EMPLOYEE", teamId: "" });
      loadAll();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleCreateTeam = async (e) => {
    e.preventDefault();
    try {
      await createTeam(teamForm);
      setTeamForm({ name: "", description: "" });
      loadAll();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      await createCategory(catForm);
      setCatForm({ name: "", description: "" });
      loadAll();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    setError("");
    try {
      await deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err) {
      console.error("Delete user failed:", err);
      setError(getErrorMessage(err));
    }
  };

  const handleDeleteTeam = async (id) => {
    if (!window.confirm("Delete this team?")) return;
    setError("");
    try {
      await deleteTeam(id);
      setTeams((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Delete team failed:", err);
      setError(getErrorMessage(err));
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm("Delete this category?")) return;
    setError("");
    try {
      await deleteCategory(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.error("Delete category failed:", err);
      setError(getErrorMessage(err));
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Admin Panel</h2>
      <ErrorBanner message={error} onClose={() => setError("")} />

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <button onClick={() => setTab("users")}>Users</button>
        <button onClick={() => setTab("teams")}>Teams</button>
        <button onClick={() => setTab("categories")}>Categories</button>
      </div>

      {tab === "users" && (
        <div>
          <form onSubmit={handleCreateUser} style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem", flexWrap: "wrap" }}>
            <input required placeholder="Name" value={userForm.name} onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} />
            <input required type="email" placeholder="Email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} />
            <select value={userForm.role} onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}>
              <option value="EMPLOYEE">EMPLOYEE</option>
              <option value="SUPPORT_AGENT">SUPPORT_AGENT</option>
              <option value="MANAGER">MANAGER</option>
            </select>
            <select value={userForm.teamId} onChange={(e) => setUserForm({ ...userForm, teamId: e.target.value })}>
              <option value="">No Team</option>
              {teams.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
            <button type="submit">Add User</button>
          </form>
          <ul>
            {users.map((u) => (
              <li key={u.id}>
                {u.name} ({u.email}) — {u.role} | Team ID: {u.teamId ?? "None"}{" "}
                <button onClick={() => handleDeleteUser(u.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === "teams" && (
        <div>
          <form onSubmit={handleCreateTeam} style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
            <input required placeholder="Team Name" value={teamForm.name} onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })} />
            <input placeholder="Description" value={teamForm.description} onChange={(e) => setTeamForm({ ...teamForm, description: e.target.value })} />
            <button type="submit">Add Team</button>
          </form>
          <ul>
            {teams.map((t) => (
              <li key={t.id}>
                {t.name} — {t.description}{" "}
                <button onClick={() => handleDeleteTeam(t.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === "categories" && (
        <div>
          <form onSubmit={handleCreateCategory} style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
            <input required placeholder="Category Name" value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} />
            <input placeholder="Description" value={catForm.description} onChange={(e) => setCatForm({ ...catForm, description: e.target.value })} />
            <button type="submit">Add Category</button>
          </form>
          <ul>
            {categories.map((c) => (
              <li key={c.id}>
                {c.name} — {c.description}{" "}
                <button onClick={() => handleDeleteCategory(c.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}