import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api";
import Column from "../components/Column";
import TaskModal from "../components/TaskModal";

const STATUSES = ["todo", "in-progress", "done"];

export default function Board() {
  const { id } = useParams();
  const [board, setBoard] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [modalState, setModalState] = useState(null); // { mode: 'create'|'edit', status, task }
  const [draggedTask, setDraggedTask] = useState(null);

  useEffect(() => {
    loadBoard();
  }, [id]);

  useEffect(() => {
    loadTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, search, priorityFilter]);

  async function loadBoard() {
    const { data } = await api.get(`/boards/${id}`);
    setBoard(data);
  }

  async function loadTasks() {
    const params = {};
    if (search) params.search = search;
    if (priorityFilter) params.priority = priorityFilter;
    const { data } = await api.get(`/tasks/board/${id}`, { params });
    setTasks(data);
  }

  function tasksForStatus(status) {
    return tasks.filter((t) => t.status === status);
  }

  function handleDragStart(e, task) {
    setDraggedTask(task);
  }

  async function handleDrop(status) {
    if (!draggedTask || draggedTask.status === status) return;
    // Optimistic update
    setTasks((prev) =>
      prev.map((t) => (t._id === draggedTask._id ? { ...t, status } : t))
    );
    await api.patch(`/tasks/${draggedTask._id}`, { status });
    setDraggedTask(null);
  }

  function openCreateModal(status) {
    setModalState({ mode: "create", status });
  }

  function openEditModal(task) {
    setModalState({ mode: "edit", task });
  }

  async function handleModalSubmit(values) {
    if (modalState.mode === "create") {
      await api.post("/tasks", { boardId: id, status: modalState.status, ...values });
    } else {
      await api.patch(`/tasks/${modalState.task._id}`, values);
    }
    setModalState(null);
    loadTasks();
  }

  async function handleDelete(task) {
    if (!confirm(`Delete "${task.title}"?`)) return;
    await api.delete(`/tasks/${task._id}`);
    loadTasks();
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Link to="/dashboard" style={{ fontSize: "0.85rem" }}>
            &larr; All boards
          </Link>
          <h2 style={{ marginTop: 6 }}>{board?.title || "Loading..."}</h2>
          {board?.description && <p>{board.description}</p>}
        </div>
      </div>

      <div className="board-toolbar">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="">All priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="kanban">
        {STATUSES.map((status) => (
          <Column
            key={status}
            status={status}
            tasks={tasksForStatus(status)}
            onDrop={handleDrop}
            onDragStart={handleDragStart}
            onEdit={openEditModal}
            onDelete={handleDelete}
            onAdd={openCreateModal}
          />
        ))}
      </div>

      {modalState && (
        <TaskModal
          initial={modalState.mode === "edit" ? modalState.task : null}
          onClose={() => setModalState(null)}
          onSubmit={handleModalSubmit}
        />
      )}
    </div>
  );
}
