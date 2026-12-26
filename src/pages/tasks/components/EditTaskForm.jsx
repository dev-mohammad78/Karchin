import { useState } from "react";
import { FiSave, FiX } from "react-icons/fi";

/**
 * EditTaskForm component.
 * Handles editing an existing task's title.
 */
function EditTaskForm({ task, onSave, onCancel }) {
  const [title, setTitle] = useState(task.title);

  // Submit the updated task title
  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    onSave(task.id, { title: trimmedTitle });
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
        placeholder="عنوان وظیفه..."
        autoFocus
        className="min-w-0 flex-1 rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-primary"
      />

      <button
        type="submit"
        disabled={!title.trim()}
        className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
      >
        <FiSave size={18} />
        ذخیره تغییرات
      </button>

      <button
        type="button"
        onClick={onCancel}
        className="flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm text-muted hover:bg-background"
      >
        <FiX size={18} />
        انصراف
      </button>
    </form>
  );
}

export default EditTaskForm;
