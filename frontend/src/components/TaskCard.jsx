export default function TaskCard({ task, onDragStart, onEdit, onDelete }) {
  const dueLabel = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <div
      className="task-card"
      data-priority={task.priority}
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      onClick={() => onEdit(task)}
    >
      <h5>{task.title}</h5>
      {task.description && <p>{task.description}</p>}
      <div className="meta">
        <span>{dueLabel || "No due date"}</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task);
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
