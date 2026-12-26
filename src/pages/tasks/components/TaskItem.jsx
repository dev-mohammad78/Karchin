import { FiCheckSquare, FiEdit2, FiTrash2 } from "react-icons/fi";

/**
 * TaskItem component.
 * Displays a task, its priority, and available actions.
 */
function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const priorityConfig = {
    low: {
      label: "کم",
      style: "bg-priority-low/10 text-priority-low",
    },
    medium: {
      label: "متوسط",
      style: "bg-priority-medium/10 text-priority-medium",
    },
    high: {
      label: "زیاد",
      style: "bg-priority-high/10 text-priority-high",
    },
  };

  const priority = priorityConfig[task.priority || "medium"];

  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-4">
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={
          task.completed
            ? "علامت‌گذاری به‌عنوان انجام‌نشده"
            : "علامت‌گذاری به‌عنوان انجام‌شده"
        }
        className={`shrink-0 ${task.completed ? "text-primary" : "text-muted"}`}
      >
        <FiCheckSquare size={20} />
      </button>

      <span
        className={`min-w-0 flex-1 break-words text-sm ${
          task.completed ? "text-muted line-through" : "text-foreground"
        }`}
      >
        {task.title}
      </span>

      {/* Task priority badge */}
      <span
        className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium ${priority.style}`}
      >
        {priority.label}
      </span>

      <button
        type="button"
        onClick={() => onEdit(task)}
        aria-label="ویرایش وظیفه"
        className="shrink-0 rounded-lg p-2 text-muted hover:bg-primary/10 hover:text-primary"
      >
        <FiEdit2 size={17} />
      </button>

      <button
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label="حذف وظیفه"
        className="shrink-0 rounded-lg p-2 text-danger hover:bg-danger/10"
      >
        <FiTrash2 size={17} />
      </button>
    </div>
  );
}

export default TaskItem;
