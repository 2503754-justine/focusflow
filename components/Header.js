// jcortez3
"use client";

import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

const TABS = [
  { id: "dashboard", label: "Dashboard" },
  { id: "tasks", label: "Tasks" },
  { id: "planner", label: "AI Planner" }
];

export default function Header({ user, tab, onTab }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-icon">⚡</span> FocusFlow
        </div>
        <nav className="tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`tab ${tab === t.id ? "tab-active" : ""}`}
              onClick={() => onTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <div className="user-box">
          <span className="user-email" title={user.email}>
            {user.displayName || user.email}
          </span>
          <button className="btn btn-outline btn-sm" onClick={() => signOut(auth)}>
            Sign out
          </button>
        </div>
      </div>
    </header>
  );
}
