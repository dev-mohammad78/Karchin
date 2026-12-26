import { useState } from "react";

import { FiSearch } from "react-icons/fi";

import TaskItem from "./components/TaskItem";
import TaskStats from "./components/TaskStats";
import AddTaskForm from "./components/AddTaskForm";
import EditTaskForm from "./components/EditTaskForm";
import useTaskStore from "../../stores/taskStore";

/**
 * Tasks page.
 * Displays, adds, edits, completes, and deletes tasks.
 */
function Tasks() {
  const [editingTask, setEditingTask] = useState(null);

  // filter state to manage task filtering (all, active, completed)
  const [filter, setFilter] = useState("all");

  //search term state to manage task searching
  const [searchTerm, setSearchTerm] = useState("");

  // Get task data and actions from Zustand
  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const toggleTask = useTaskStore((state) => state.toggleTask);

  // Load a task into the form for editing
  // Select a task for editing
  const handleEditTask = (task) => {
    setEditingTask(task);
  };

  // Save the edited task
  const handleSaveTask = (taskId, updatedData) => {
    updateTask(taskId, updatedData);
    setEditingTask(null);
  };

  // Filter tasks by status and search term
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    const matchesFilter =
      filter === "active"
        ? !task.completed
        : filter === "completed"
          ? task.completed
          : true;

    return matchesSearch && matchesFilter;
  });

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
      <TaskStats tasks={tasks} />
      {/* Add or edit task form */}
      {editingTask ? (
        <EditTaskForm
          key={editingTask.id}
          task={editingTask}
          onSave={handleSaveTask}
          onCancel={() => setEditingTask(null)}
        />
      ) : (
        <AddTaskForm onAdd={(title) => addTask({ title })} />
      )}

      {/* search form for task */}
      <div className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3">
        <FiSearch className="shrink-0 text-muted" size={18} />

        <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="جستجوی وظایف..."
          className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
        />
      </div>
      {/* Filter tasks */}
      <div className="flex flex-wrap gap-2">
        {[
          { label: "همه وظایف", value: "all" },
          { label: "انجام‌نشده", value: "active" },
          { label: "انجام‌شده", value: "completed" },
        ].map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => setFilter(item.value)}
            className={`rounded-xl px-4 py-2 text-sm transition ${
              filter === item.value
                ? "bg-primary text-white"
                : "border border-border bg-surface text-muted hover:text-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      {/* Task list */}
      <section className="rounded-2xl border border-border bg-surface p-5">
        <h2 className="mb-5 text-lg font-bold text-foreground">فهرست وظایف</h2>

        {filteredTasks.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted">
            هنوز وظیفه‌ای ثبت نکرده‌اید.
          </p>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onEdit={handleEditTask}
                onDelete={deleteTask}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Tasks;
