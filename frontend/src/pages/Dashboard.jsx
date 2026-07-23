import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Dashboard() {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    loadBoards();
  }, []);

  async function loadBoards() {
    setLoading(true);
    const { data } = await api.get("/boards");
    setBoards(data);
    setLoading(false);
  }

  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim()) return;
    await api.post("/boards", { title, description });
    setTitle("");
    setDescription("");
    setShowForm(false);
    loadBoards();
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2>Your boards</h2>
          <p>Pick a board to manage its tasks, or start a new one.</p>
        </div>
      </div>

      {showForm && (
        <form className="auth-card" style={{ marginBottom: 24, maxWidth: 480 }} onSubmit={handleCreate}>
          <div className="field">
            <label htmlFor="title">Board title</label>
            <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="field">
            <label htmlFor="description">Description (optional)</label>
            <input id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-primary" type="submit">Create board</button>
            <button className="btn btn-ghost" type="button" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <p>Loading boards...</p>
      ) : boards.length === 0 && !showForm ? (
        <div className="empty-state">
          <p>You don't have any boards yet.</p>
          <button className="btn btn-accent" onClick={() => setShowForm(true)}>
            Create your first board
          </button>
        </div>
      ) : (
        <div className="board-grid">
          {boards.map((board) => (
            <Link key={board._id} to={`/boards/${board._id}`} className="board-tile">
              <h3>{board.title}</h3>
              <p>{board.description || "No description"}</p>
            </Link>
          ))}
          {!showForm && (
            <button className="board-tile-new" onClick={() => setShowForm(true)}>
              + New board
            </button>
          )}
        </div>
      )}
    </div>
  );
}
