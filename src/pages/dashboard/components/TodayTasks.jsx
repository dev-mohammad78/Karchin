import { useState } from "react";
import { FiCheckSquare, FiClock, FiPlus } from "react-icons/fi";

function TodayTasks() {
  // Controls the visibility of the new task form
  const [showTaskForm, setShowTaskForm] = useState(false);
  // Stores daily tasks and their completion status
  const [todayTasks, setTodayTasks] = useState([
    { id: 1, title: "بررسی و تکمیل پروژه کارچین", completed: true },
    { id: 2, title: "مطالعه React و Zustand", completed: false },
    { id: 3, title: "تمرین طراحی رابط کاربری", completed: false },
    { id: 4, title: "بررسی هزینه‌های روزانه", completed: true },
  ]);
  // Stores the title of the new task
  const [newTaskTitle, setNewTaskTitle] = useState("");

  // Toggles a task's completion status
  const toggleTask = (taskId) => {
    setTodayTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Adds a new task to the list
  const addTask = (event) => {
    event.preventDefault();

    const trimmedTitle = newTaskTitle.trim();

    if (!trimmedTitle) return;

    setTodayTasks((previousTasks) => [
      ...previousTasks,
      {
        id: Date.now(),
        title: trimmedTitle,
        completed: false,
      },
    ]);

    setNewTaskTitle("");
    setShowTaskForm(false);
  };

  return (
    <div className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      {/* Section header */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-foreground">وظایف امروز</h2>
          <p className="mt-1 text-xs text-muted">
            کارهایی که برای امروز برنامه‌ریزی کرده‌اید
          </p>
        </div>

        <button
          onClick={() => setShowTaskForm((previous) => !previous)}
          className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
        >
          <FiPlus size={15} />
          افزودن
        </button>
      </div>

      {/* New task form */}
      {showTaskForm && (
        <form onSubmit={addTask} className="mb-5 flex gap-2">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(event) => setNewTaskTitle(event.target.value)}
            placeholder="عنوان وظیفه جدید..."
            className="min-w-0 flex-1 rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
            autoFocus
          />

          <button
            type="submit"
            className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90"
          >
            ثبت
          </button>
        </form>
      )}

      {/* Task list */}
      <div className="space-y-4">
        {todayTasks.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() => toggleTask(task.id)}
            className="flex w-full items-center gap-3 text-right"
          >
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                task.completed
                  ? "border-primary bg-primary text-white"
                  : "border-border"
              }`}
            >
              {task.completed && <FiCheckSquare size={13} />}
            </span>

            <span
              className={`min-w-0 text-sm ${
                task.completed ? "text-muted line-through" : "text-foreground"
              }`}
            >
              {task.title}
            </span>
          </button>
        ))}
      </div>

      {/* Task completion summary */}
      <div className="mt-6 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted">
        <FiClock size={14} />

        <span>
          {todayTasks.filter((task) => task.completed).length} از{" "}
          {todayTasks.length} وظیفه انجام شده
        </span>
      </div>
    </div>
  );
}

export default TodayTasks;
