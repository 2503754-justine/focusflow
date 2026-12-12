// jcortez3
export const PRIORITIES = ["low", "medium", "high"];
export const STATUSES = ["todo", "in-progress", "done"];
export const STATUS_LABELS = { todo: "To do", "in-progress": "In progress", done: "Done" };

export function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function validateTask(task, { isNew = true } = {}) {
  const errors = {};
  const title = (task.title ?? "").trim();
  if (title.length < 3) errors.title = "Title must be at least 3 characters.";
  else if (title.length > 100) errors.title = "Title must be 100 characters or less.";
  if ((task.description ?? "").trim().length > 500) {
    errors.description = "Description must be 500 characters or less.";
  }
  if (!PRIORITIES.includes(task.priority)) errors.priority = "Choose a valid priority.";
  if (!STATUSES.includes(task.status)) errors.status = "Choose a valid status.";
  if (!task.dueDate) errors.dueDate = "Due date is required.";
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(task.dueDate)) errors.dueDate = "Enter a valid date.";
  else if (isNew && task.dueDate < todayISO()) errors.dueDate = "Due date cannot be in the past.";
  const minutes = Number(task.estimateMinutes);
  if (!Number.isInteger(minutes) || minutes < 5 || minutes > 600) {
    errors.estimateMinutes = "Estimate must be a whole number from 5 to 600 minutes.";
  }
  return errors;
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
