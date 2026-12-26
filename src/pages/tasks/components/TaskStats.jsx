
/**
 * TaskStats component.
 * Displays total, completed, and remaining task counts.
 */
function TaskStats({ tasks }) {
  const completedTasks = tasks.filter((task) => task.completed).length;
  const activeTasks = tasks.length - completedTasks;

  const statistics = [
    { title: "همه وظایف", value: tasks.length },
    { title: "انجام شده", value: completedTasks },
    { title: "باقی‌مانده", value: activeTasks },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {statistics.map((item) => (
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
  );
}

export default TaskStats;
