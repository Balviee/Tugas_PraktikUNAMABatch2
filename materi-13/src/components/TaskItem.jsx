import { memo } from "react";

const TaskItem = memo(function TaskItem({ tugas, onToggle }) {
  return (
    <li className={`task-item ${tugas.selesai ? "completed" : ""}`}>
      <div className="task-info">
        <span className="task-indicator">{tugas.selesai ? "✓" : "○"}</span>

        <span className="task-title">{tugas.judul}</span>
      </div>

      <button
        type="button"
        className="btn-status"
        onClick={() => onToggle(tugas.id)}
        aria-pressed={tugas.selesai}
      >
        {tugas.selesai ? "Aktifkan" : "Selesai"}
      </button>
    </li>
  );
});

export default TaskItem;
