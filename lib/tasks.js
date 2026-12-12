// jcortez3
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from "firebase/firestore";
import { db } from "./firebase";

const tasksRef = (uid) => collection(db, "users", uid, "tasks");
const taskDoc = (uid, id) => doc(db, "users", uid, "tasks", id);

export function subscribeTasks(uid, onData, onError) {
  const q = query(tasksRef(uid), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  );
}

export function addTask(uid, task) {
  return addDoc(tasksRef(uid), {
    title: task.title.trim(),
    description: (task.description ?? "").trim(),
    priority: task.priority,
    status: task.status ?? "todo",
    dueDate: task.dueDate,
    estimateMinutes: Number(task.estimateMinutes),
    source: task.source ?? "manual",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}

export function updateTask(uid, id, changes) {
  const data = { ...changes, updatedAt: serverTimestamp() };
  if (typeof data.title === "string") data.title = data.title.trim();
  if (typeof data.description === "string") data.description = data.description.trim();
  if (data.estimateMinutes !== undefined) data.estimateMinutes = Number(data.estimateMinutes);
  return updateDoc(taskDoc(uid, id), data);
}

export function deleteTask(uid, id) {
  return deleteDoc(taskDoc(uid, id));
}
