"use client";
import {useAppData} from "@/components/data/AppDataProvider";
import {useState} from "react";

export default function TasksPage() {
  const {tasks, addTask, toggleTask, deleteTask} = useAppData();
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"Low" | "Med" | "High">("Med");
  const submit = () => {
    if (!title.trim()) return;
    addTask({title: title.trim(), priority, done: false});
    setTitle("");
  };
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold tracking-tight">Tasks</h1>
        <p className="text-sm faded max-w-lg">
          Unified task manager. Link tasks to goals (coming soon) to see impact
          on financial objectives.
        </p>
      </header>
      <div className="card">
        <h2 className="card-title">Add Task</h2>
        <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto_auto]">
          <input
            className="field"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          <select
            className="field"
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as "Low" | "Med" | "High")
            }
          >
            <option>Low</option>
            <option>Med</option>
            <option>High</option>
          </select>
          <button className="ui-btn primary" onClick={submit}>
            Add
          </button>
        </div>
      </div>
      <div className="card">
        <h2 className="card-title">Open Tasks</h2>
        <ul className="space-y-2 text-sm">
          {tasks.map((t) => (
            <li key={t.id} className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTask(t.id)}
              />
              <span
                className={
                  "flex-1 " + (t.done ? "line-through opacity-60" : "")
                }
              >
                {t.title}
              </span>
              <span className="badge">{t.priority}</span>
              <button
                className="ui-btn danger text-xs !px-2 !py-1"
                onClick={() => deleteTask(t.id)}
                title="Delete task"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
