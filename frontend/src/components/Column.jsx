import { useState } from "react";
import TaskCard from "./TaskCard";

const LABELS = {
  todo: "To do",
  "in-progress": "In progress",
  done: "Done",
};

export default function Column({ status, tasks, onDrop, onDragStart, onEdit, onDelete, onAdd }) {
  const [dragOver, setDragOver] = useState(false);

  function handleDragOver(e) {
    e.preventDefault();
    setDragOver(true);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    onDrop(status);
  }

  return (
    <div
      className={`kanban-column${dragOver ? " drag-over" : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
    >
      <h4>
        <span>{LABELS[status]}</span>
        <span>{tasks.length}</span>
      </h4>

      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onDragStart={onDragStart}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}

      <button className="add-task-btn" onClick={() => onAdd(status)}>
        + Add task
      </button>
    </div>
  );
}
