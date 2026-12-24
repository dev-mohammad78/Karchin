import { useState } from "react";
import { FiCheckSquare, FiClock, FiPlus, FiX } from "react-icons/fi";

/**
 * TodayTasks component.
 * Displays today's tasks and allows users to add and complete tasks.
 * Receives task data and actions through props.
 */
function TodayTasks({ tasks = [], onToggleTask, onAddTask }) {
  // Controls the visibility of the new task form
  const [showTaskForm, setShowTaskForm] = useState(false);

  // Stores the title of the task being created
  const [newTaskTitle, setNewTaskTitle] = useState("");

  // Handles adding a new task
  function handleAddTask(event) {
    event.preventDefault();

    const trimmedTitle = newTaskTitle.trim();

    if (!trimmedTitle) return;

    onAddTask(trimmedTitle);

    setNewTaskTitle("");
    setShowTaskForm(false);
  }

  // Counts completed tasks
  const completedTasks = tasks.filter((task) => task.completed).length;

  return (
    <section className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-foreground">وظایف امروز</h2>

          <p className="mt-1 text-xs text-muted">
            کارهایی که برای امروز برنامه‌ریزی کرده‌اید
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted">
          <FiCheckSquare size={15} />
          <span>
            {completedTasks} از {tasks.length} انجام‌شده
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {tasks.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted">
            هنوز وظیفه‌ای ثبت نشده است.
          </p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3 rounded-xl bg-surface-secondary p-3"
            >
              <button
                onClick={() => onToggleTask(task.id)}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                  task.completed
                    ? "border-primary bg-primary text-white"
                    : "border-muted"
                }`}
                aria-label={
                  task.completed
                    ? "علامت‌گذاری به‌عنوان انجام‌نشده"
                    : "علامت‌گذاری به‌عنوان انجام‌شده"
                }
              >
                {task.completed && <FiCheckSquare size={14} />}
              </button>

              <span
                className={`min-w-0 flex-1 text-sm ${
                  task.completed ? "text-muted line-through" : "text-foreground"
                }`}
              >
                {task.title}
              </span>

              {!task.completed && (
                <FiClock className="shrink-0 text-muted" size={15} />
              )}
            </div>
          ))
        )}
      </div>

      {showTaskForm ? (
        <form onSubmit={handleAddTask} className="mt-4 space-y-3">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(event) => setNewTaskTitle(event.target.value)}
            placeholder="عنوان وظیفه جدید..."
            className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
            autoFocus
          />

          <div className="flex gap-2">
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <FiPlus size={16} />
              افزودن وظیفه
            </button>

            <button
              type="button"
              onClick={() => {
                setShowTaskForm(false);
                setNewTaskTitle("");
              }}
              className="rounded-xl border border-border px-4 py-2.5 text-muted transition-colors hover:bg-surface-secondary"
              aria-label="بستن فرم"
            >
              <FiX size={18} />
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setShowTaskForm(true)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-border py-3 text-sm font-medium text-muted transition-colors hover:border-primary hover:text-primary"
        >
          <FiPlus size={17} />
          افزودن وظیفه جدید
        </button>
      )}
    </section>
  );
}

export default TodayTasks;
