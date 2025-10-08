import DueBadge from "./DueBadge";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="task" key={task.id}>
      <label className="taskMain">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => onToggle(task.id)} 
        />
        <span className={task.isDone ? "done" : ""}>{task.title}</span>
        
        {/* TASK 3, Part B: Only render DueBadge if task is NOT done */}
        {!task.isDone && <DueBadge dueDate={task.dueDate} />}
      </label>

      {/* TASK 4, Part B: Delete task on button click */}
      <button className="ghost" aria-label="Delete task" onClick={() => onDelete(task.id)}>
        ✕
      </button>
    </li>
  );
}