// jcortez3
const PRIORITY_WEIGHT = { high: 3, medium: 2, low: 1 };

export function daysUntil(dueDate) {
  if (!dueDate) return Infinity;
  const [y, m, d] = dueDate.split("-").map(Number);
  const due = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((due - today) / 86400000);
}

function urgency(days) {
  if (days < 0) return 5;
  if (days === 0) return 4;
  if (days === 1) return 3;
  if (days <= 3) return 2;
  if (days <= 7) return 1;
  return 0;
}

export function smartScore(task) {
  if (task.status === "done") return -1;
  const inProgressBonus = task.status === "in-progress" ? 0.5 : 0;
  return (PRIORITY_WEIGHT[task.priority] ?? 1) + urgency(daysUntil(task.dueDate)) + inProgressBonus;
}

export function smartSort(tasks) {
  return [...tasks].sort(
    (a, b) => smartScore(b) - smartScore(a) || daysUntil(a.dueDate) - daysUntil(b.dueDate)
  );
}

export function dueLabel(dueDate) {
  const days = daysUntil(dueDate);
  if (days === Infinity) return "No due date";
  if (days < 0) return `Overdue by ${-days} day${days === -1 ? "" : "s"}`;
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due in ${days} days`;
}

export function computeStats(tasks) {
  const open = tasks.filter((t) => t.status !== "done");
  const done = tasks.length - open.length;
  return {
    total: tasks.length,
    done,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    overdue: open.filter((t) => daysUntil(t.dueDate) < 0).length,
    dueToday: open.filter((t) => daysUntil(t.dueDate) === 0).length,
    completion: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
    remainingMinutes: open.reduce((sum, t) => sum + (Number(t.estimateMinutes) || 0), 0)
  };
}

export function buildDailyPlan(tasks, capacityMinutes) {
  const plan = [];
  let used = 0;
  for (const task of smartSort(tasks.filter((t) => t.status !== "done"))) {
    const minutes = Number(task.estimateMinutes) || 30;
    if (used + minutes <= capacityMinutes) {
      plan.push(task);
      used += minutes;
    }
  }
  return { plan, used };
}

export function formatMinutes(total) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (!h) return `${m}m`;
  return m ? `${h}h ${m}m` : `${h}h`;
}
