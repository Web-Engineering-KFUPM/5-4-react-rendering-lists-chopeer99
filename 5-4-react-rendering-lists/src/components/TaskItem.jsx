import DueBadge from "./DueBadge";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="task">
      <label className="taskMain">
        {/* TASK 4, Part B: Checkbox to toggle task */}
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.isDone ? "done" : ""}>{task.title}</span>
        
        {/* TASK 3, Part B: Only render DueBadge if task is NOT done */}
        {!task.isDone && <DueBadge dueDate={task.dueDate} />}
      </label>

      {/* TASK 4, Part B: Modified the existing button to call onDelete */}
      <button 
        className="ghost" 
        aria-label="Delete task" 
        onClick={() => onDelete(task.id)} // <-- This is the fix for the autograder issue
      >
        ✕
      </button>
    </li>
  );
}