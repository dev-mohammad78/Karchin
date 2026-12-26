import { useState } from "react";
import { FiPlus, FiTrash2, FiCheckSquare, FiEdit2, FiX } from "react-icons/fi";

import EditTaskForm from "./components/EditTaskForm";
import useTaskStore from "../../stores/taskStore";

/**
 * Tasks page.
 * Displays, adds, edits, completes, and deletes tasks.
 */
function Tasks() {
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  // Get task data and actions from Zustand
  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const toggleTask = useTaskStore((state) => state.toggleTask);

  // Add a new task or save an existing task
  function handleSubmitTask(event) {
    event.preventDefault();

    const title = newTaskTitle.trim();
    if (!title) return;

    if (editingTaskId !== null) {
      updateTask(editingTaskId, { title });
    } else {
      addTask({ title });
    }

    setNewTaskTitle("");
    setEditingTaskId(null);
  }

  // Load a task into the form for editing
  // Select a task for editing
  function handleEditTask(task) {
    setEditingTask(task);
  }

  // Save the edited task
  function handleSaveTask(taskId, updatedData) {
    updateTask(taskId, updatedData);
    setEditingTask(null);
  }

  // Cancel the current editing operation
  function handleCancelEdit() {
    setNewTaskTitle("");
    setEditingTaskId(null);
  }

  // Calculate task statistics
  const completedTasks = tasks.filter((task) => task.completed).length;
  const activeTasks = tasks.length - completedTasks;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          مدیریت وظایف
        </h1>
        <p className="mt-2 text-sm text-muted">
          وظایف روزانه خود را مدیریت کنید.
        </p>
      </div>

      {/* Task statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { title: "همه وظایف", value: tasks.length },
          { title: "انجام شده", value: completedTasks },
          { title: "باقی‌مانده", value: activeTasks },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-border bg-surface p-5"
          >
            <p className="text-sm text-muted">{item.title}</p>
            <p className="mt-3 text-2xl font-bold text-foreground">
              {new Intl.NumberFormat("fa-IR").format(item.value)}
            </p>
          </div>
        ))}
      </div>

      {/* Add or edit task form */}
      {editingTask ? (
        <EditTaskForm
          key={editingTask.id}
          task={editingTask}
          onSave={handleSaveTask}
          onCancel={() => setEditingTask(null)}
        />
      ) : (
        <form
          onSubmit={handleSubmitTask}
          className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 sm:flex-row"
        >
          <input
            type="text"
            value={newTaskTitle}
            onChange={(event) => setNewTaskTitle(event.target.value)}
            placeholder="عنوان وظیفه جدید..."
            className="min-w-0 flex-1 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
          />

          <button
            type="submit"
            disabled={!newTaskTitle.trim()}
            className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
          >
            <FiPlus size={18} />
            افزودن وظیفه
          </button>
        </form>
      )}

      {/* Task list */}
      <section className="rounded-2xl border border-border bg-surface p-5">
        <h2 className="mb-5 text-lg font-bold text-foreground">فهرست وظایف</h2>

        {tasks.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted">
            هنوز وظیفه‌ای ثبت نکرده‌اید.
          </p>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-3 rounded-xl border border-border bg-background p-4"
              >
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  aria-label={
                    task.completed
                      ? "علامت‌گذاری به‌عنوان انجام‌نشده"
                      : "علامت‌گذاری به‌عنوان انجام‌شده"
                  }
                  className={`shrink-0 ${
                    task.completed ? "text-primary" : "text-muted"
                  }`}
                >
                  <FiCheckSquare size={20} />
                </button>

                <span
                  className={`min-w-0 flex-1 break-words text-sm ${
                    task.completed
                      ? "text-muted line-through"
                      : "text-foreground"
                  }`}
                >
                  {task.title}
                </span>

                <button
                  type="button"
                  onClick={() => handleEditTask(task)}
                  aria-label="ویرایش وظیفه"
                  className="shrink-0 rounded-lg p-2 text-muted hover:bg-primary/10 hover:text-primary"
                >
                  <FiEdit2 size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  aria-label="حذف وظیفه"
                  className="shrink-0 rounded-lg p-2 text-danger hover:bg-danger/10"
                >
                  <FiTrash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Tasks;
