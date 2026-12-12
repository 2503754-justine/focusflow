// jcortez3
"use client";

import { useEffect, useState } from "react";
import Header from "./Header";
import Dashboard from "./Dashboard";
import TaskList from "./TaskList";
import AIPlanner from "./AIPlanner";
import { useToast } from "./ToastProvider";
import { addTask, deleteTask, subscribeTasks, updateTask } from "@/lib/tasks";

export default function AppShell({ user }) {
  const notify = useToast();
  const [tab, setTab] = useState("dashboard");
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return subscribeTasks(
      user.uid,
      (list) => {
        setTasks(list);
        setLoading(false);
      },
      (err) => {
        console.error(err);
        notify("Could not load tasks from the database.", "error");
        setLoading(false);
      }
    );
  }, [user.uid, notify]);

  async function run(action, successMessage) {
    try {
      await action();
      if (successMessage) notify(successMessage);
      return true;
    } catch (err) {
      console.error(err);
      notify("Database error: " + (err.code || err.message), "error");
      return false;
    }
  }

  const handlers = {
    onAdd: (task) => run(() => addTask(user.uid, task), "Task added."),
    onAddMany: (list) => run(() => Promise.all(list.map((t) => addTask(user.uid, t)))),
    onUpdate: (id, changes) => run(() => updateTask(user.uid, id, changes), "Task updated."),
    onDelete: (id) => run(() => deleteTask(user.uid, id), "Task deleted.")
  };

  return (
    <>
      <Header user={user} tab={tab} onTab={setTab} />
      <main className="container">
        {loading ? (
          <div className="center-screen">
            <div className="spinner" />
          </div>
        ) : tab === "dashboard" ? (
          <Dashboard tasks={tasks} onUpdate={handlers.onUpdate} onGoTo={setTab} />
        ) : tab === "tasks" ? (
          <TaskList tasks={tasks} {...handlers} />
        ) : (
          <AIPlanner onAddMany={handlers.onAddMany} />
        )}
      </main>
      <footer className="footer">FocusFlow · Built with ReactJS, Next.js, Firebase and Vercel</footer>
    </>
  );
}
