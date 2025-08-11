"use client";
import {useAppData} from "@/components/data/AppDataProvider";
import {useState} from "react";

export default function GoalsPage() {
  const {goals, addGoal, updateGoalProgress} = useAppData();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const submit = () => {
    if (!title.trim()) return;
    const amt = parseFloat(amount) || undefined;
    addGoal({title: title.trim(), targetAmount: amt});
    setTitle("");
    setAmount("");
  };
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold tracking-tight">Goals</h1>
        <p className="text-sm faded max-w-lg">
          Link financial and life objectives. Tasks connected to goals will
          auto-increment progress.
        </p>
      </header>
      <div className="card">
        <h2 className="card-title">Add Goal</h2>
        <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
          <input
            className="field"
            placeholder="Goal title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="field"
            placeholder="Target amount (optional)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          <button className="ui-btn primary" onClick={submit}>
            Add
          </button>
        </div>
      </div>
      <div className="card">
        <h2 className="card-title">Active Goals</h2>
        <ul className="space-y-4">
          {goals.map((g) => (
            <li key={g.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium">{g.title}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs faded">
                    {Math.round(g.progress * 100)}%
                  </span>
                  {g.targetAmount && (
                    <span className="text-xs faded">
                      ${g.targetAmount.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
              <div className="h-3 rounded-full bg-elevate-hover overflow-hidden">
                <div
                  className="h-full bg-accent transition-all"
                  style={{width: `${g.progress * 100}%`}}
                />
              </div>
              <div className="flex items-center justify-between">
                <button
                  className="ui-btn outline text-xs"
                  onClick={() => {
                    const newProgress = prompt(
                      "Update progress (0-100)",
                      String(Math.round(g.progress * 100))
                    );
                    if (!newProgress) return;
                    const p = parseFloat(newProgress) / 100;
                    if (isNaN(p)) return;
                    updateGoalProgress(g.id, Math.max(0, Math.min(1, p)));
                  }}
                >
                  Update Progress
                </button>
                <span className="text-xs faded">
                  {g.targetAmount
                    ? `$${Math.round(
                        g.progress * g.targetAmount
                      ).toLocaleString()} saved`
                    : "Progress tracked"}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
