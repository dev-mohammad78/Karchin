import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Task store.
 * Manages and persists task data across Karchin.
 */
const useTaskStore = create(
  persist(
    (set) => ({
      // Stores all tasks
      tasks: [],

      // Adds a new task
      addTask: (taskData) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              ...taskData,
              priority: taskData.priority || "medium",
              id: Date.now(),
              completed: false,
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      // Deletes a task by its ID
      deleteTask: (taskId) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== taskId),
        })),

      // Updates an existing task
      updateTask: (taskId, updatedData) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, ...updatedData } : task,
          ),
        })),

      // Toggles a task's completion status
      toggleTask: (taskId) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, completed: !task.completed } : task,
          ),
        })),
    }),
    {
      name: "karchin-tasks",
    },
  ),
);

export default useTaskStore;
