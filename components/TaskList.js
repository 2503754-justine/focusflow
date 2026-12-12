// jcortez3
"use client";

import { useMemo, useState } from "react";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";
import { daysUntil, smartSort } from "@/lib/schedule";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "todo", label: "To do" },
  { id: "in-progress", label: "In progress" },
  { id: "done", label: "Done" },
  { id: "overdue", label: "Overdue" }
];

export default function TaskList({ tasks, onAdd, onUpdate, onDelete }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("smart");

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    let list = tasks.filter((t) => {
      if (filter === "overdue") return t.status !== "done" && daysUntil(t.dueDate) < 0;
      return filter === "all" || t.status === filter;
    });
    if (term) {
      list = list.filter(
        (t) => t.title.toLowerCase().includes(term) || (t.description ?? "").toLowerCase().includes(term)
      );
    }
    if (sort === "smart") return smartSort(list);
    if (sort === "due") return [...list].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    return list;
  }, [tasks, filter, search, sort]);

  return (
    <div className="stack">
      <section className="card">
        <h2>Add a task</h2>
        <TaskForm onSubmit={onAdd} />
      </section>
      <section className="card">
        <div className="list-toolbar">
          <h2>My tasks ({visible.length})</h2>
          <div className="toolbar-controls">
            <input
              type="search"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
              <option value="smart">Smart priority</option>
              <option value="due">Due date</option>
              <option value="created">Newest first</option>
            </select>
          </div>
        </div>
        <div className="chips">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              className={`chip ${filter === f.id ? "chip-active" : ""}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        {visible.length ? (
          <ul className="task-list">
            {visible.map((t) => (
              <TaskItem key={t.id} task={t} onUpdate={onUpdate} onDelete={onDelete} />
            ))}
          </ul>
        ) : (
          <p className="empty">No tasks found. Add one above or try the AI Planner.</p>
        )}
      </section>
    </div>
  );
}
