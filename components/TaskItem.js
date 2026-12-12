// jcortez3
"use client";

import { useState } from "react";
import TaskForm from "./TaskForm";
import { STATUSES, STATUS_LABELS } from "@/lib/validation";
import { daysUntil, dueLabel, formatMinutes } from "@/lib/schedule";

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const days = daysUntil(task.dueDate);
  const overdue = task.status !== "done" && days < 0;

  if (editing) {
    return (
      <li className="task-item editing">
        <TaskForm
          initial={task}
          onCancel={() => setEditing(false)}
          onSubmit={async (data) => {
            const ok = await onUpdate(task.id, {
              title: data.title,
              description: data.description,
              priority: data.priority,
              status: data.status,
              dueDate: data.dueDate,
              estimateMinutes: data.estimateMinutes
            });
            if (ok) setEditing(false);
          }}
        />
      </li>
    );
  }

  return (
    <li className={`task-item ${task.status === "done" ? "is-done" : ""} ${overdue ? "is-overdue" : ""}`}>
      <div className="task-main">
        <input
          type="checkbox"
          className="task-check"
          checked={task.status === "done"}
          onChange={(e) => onUpdate(task.id, { status: e.target.checked ? "done" : "todo" })}
          aria-label="Mark as done"
        />
        <div className="task-text">
          <div className="task-title">
            {task.title}
            {task.source === "ai" && <span className="badge badge-ai">AI</span>}
          </div>
          {task.description && <div className="task-desc">{task.description}</div>}
          <div className="task-meta">
            <span className={`badge badge-${task.priority}`}>{task.priority}</span>
            <span className={overdue ? "danger" : ""}>{dueLabel(task.dueDate)}</span>
            <span>⏱ {formatMinutes(Number(task.estimateMinutes) || 0)}</span>
          </div>
        </div>
      </div>
      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onUpdate(task.id, { status: e.target.value })}
          aria-label="Status"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
        <button className="btn btn-outline btn-sm" onClick={() => setEditing(true)}>
          Edit
        </button>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => {
            if (window.confirm(`Delete "${task.title}"?`)) onDelete(task.id);
          }}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
