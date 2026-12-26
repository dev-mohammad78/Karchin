import { useState } from "react";
import { FiPlus } from "react-icons/fi";

/**
 * AddTaskForm component.
 * Handles creating a task with a selected priority.
 */
function AddTaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");

  // Submit a new task
  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onAdd({ title: trimmedTitle, priority });

    setTitle("");
    setPriority("medium");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5 sm:flex-row"
    >
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="عنوان وظیفه جدید..."
        className="min-w-0 flex-1 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
      />

      <select
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
        className="rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
      >
        <option value="low">اولویت کم</option>
        <option value="medium">اولویت متوسط</option>
        <option value="high">اولویت زیاد</option>
      </select>

      <button
        type="submit"
        disabled={!title.trim()}
        className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <FiPlus size={18} />
        افزودن وظیفه
      </button>
    </form>
  );
}

export default AddTaskForm;
