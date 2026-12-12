// jcortez3
"use client";

import { useState } from "react";
import { PRIORITIES, STATUSES, STATUS_LABELS, todayISO, validateTask } from "@/lib/validation";

const EMPTY = {
  title: "",
  description: "",
  priority: "medium",
  status: "todo",
  dueDate: todayISO(),
  estimateMinutes: 30
};

export default function TaskForm({ initial, onSubmit, onCancel }) {
  const isNew = !initial;
  const [form, setForm] = useState(initial ? { ...EMPTY, ...initial } : EMPTY);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validateTask(form, { isNew });
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      await onSubmit({ ...form, estimateMinutes: Number(form.estimateMinutes) });
      if (isNew) setForm({ ...EMPTY, dueDate: todayISO() });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="form task-form" onSubmit={handleSubmit} noValidate>
      <label className="span-2">
        Title *
        <input value={form.title} onChange={set("title")} maxLength={100} placeholder="e.g. Finish math reviewer" />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </label>
      <label className="span-2">
        Description
        <textarea value={form.description} onChange={set("description")} rows={2} maxLength={500} placeholder="Optional details" />
        {errors.description && <span className="error-text">{errors.description}</span>}
      </label>
      <label>
        Priority
        <select value={form.priority} onChange={set("priority")}>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>
              {p[0].toUpperCase() + p.slice(1)}
            </option>
          ))}
        </select>
        {errors.priority && <span className="error-text">{errors.priority}</span>}
      </label>
      <label>
        Status
        <select value={form.status} onChange={set("status")}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
        {errors.status && <span className="error-text">{errors.status}</span>}
      </label>
      <label>
        Due date *
        <input type="date" value={form.dueDate} onChange={set("dueDate")} min={isNew ? todayISO() : undefined} />
        {errors.dueDate && <span className="error-text">{errors.dueDate}</span>}
      </label>
      <label>
        Estimate (minutes) *
        <input type="number" min={5} max={600} step={5} value={form.estimateMinutes} onChange={set("estimateMinutes")} />
        {errors.estimateMinutes && <span className="error-text">{errors.estimateMinutes}</span>}
      </label>
      <div className="form-actions span-2">
        {onCancel && (
          <button type="button" className="btn btn-outline" onClick={onCancel} disabled={busy}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? "Saving..." : isNew ? "Add task" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
