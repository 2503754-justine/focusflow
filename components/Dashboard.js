// jcortez3
"use client";

import { useState } from "react";
import { buildDailyPlan, computeStats, dueLabel, formatMinutes } from "@/lib/schedule";

const CAPACITIES = [120, 240, 360, 480];

export default function Dashboard({ tasks, onUpdate, onGoTo }) {
  const [capacity, setCapacity] = useState(240);
  const stats = computeStats(tasks);
  const { plan, used } = buildDailyPlan(tasks, capacity);

  const cards = [
    { label: "Total tasks", value: stats.total },
    { label: "Completed", value: stats.done },
    { label: "In progress", value: stats.inProgress },
    { label: "Due today", value: stats.dueToday },
    { label: "Overdue", value: stats.overdue, danger: stats.overdue > 0 },
    { label: "Work remaining", value: formatMinutes(stats.remainingMinutes) }
  ];

  return (
    <div className="stack">
      <section className="stats-grid">
        {cards.map((c) => (
          <div key={c.label} className={`card stat ${c.danger ? "stat-danger" : ""}`}>
            <div className="stat-value">{c.value}</div>
            <div className="stat-label">{c.label}</div>
          </div>
        ))}
      </section>
      <section className="card">
        <h2>Overall progress</h2>
        <div className="progress" aria-label={`${stats.completion}% complete`}>
          <div className="progress-bar" style={{ width: `${stats.completion}%` }} />
        </div>
        <p className="muted">{stats.completion}% of your tasks are complete.</p>
      </section>
      <section className="card">
        <div className="list-toolbar">
          <h2>Smart daily plan</h2>
          <label className="inline-label">
            Available time
            <select value={capacity} onChange={(e) => setCapacity(Number(e.target.value))}>
              {CAPACITIES.map((c) => (
                <option key={c} value={c}>
                  {formatMinutes(c)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="muted small">
          Ranked by priority and deadline urgency, then fitted into your available time ({formatMinutes(used)} of{" "}
          {formatMinutes(capacity)} planned).
        </p>
        {plan.length ? (
          <ol className="plan-list">
            {plan.map((t) => (
              <li key={t.id} className="plan-item">
                <div>
                  <div className="task-title">{t.title}</div>
                  <div className="task-meta">
                    <span className={`badge badge-${t.priority}`}>{t.priority}</span>
                    <span>{dueLabel(t.dueDate)}</span>
                    <span>⏱ {formatMinutes(Number(t.estimateMinutes) || 0)}</span>
                  </div>
                </div>
                <button className="btn btn-outline btn-sm" onClick={() => onUpdate(t.id, { status: "done" })}>
                  Mark done
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p className="empty">
            Nothing to plan yet.{" "}
            <button className="link-btn" onClick={() => onGoTo("planner")}>
              Let AI break down a goal
            </button>{" "}
            or{" "}
            <button className="link-btn" onClick={() => onGoTo("tasks")}>
              add a task
            </button>
            .
          </p>
        )}
      </section>
    </div>
  );
}
