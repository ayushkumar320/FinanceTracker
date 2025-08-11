"use client";
import {useAppData} from "@/components/data/AppDataProvider";
import {useState} from "react";

export default function BudgetPage() {
  const {budgetUsage, addBudget, updateBudgetLimit} = useAppData();
  const [cat, setCat] = useState("");
  const [limit, setLimit] = useState("");
  const submit = () => {
    const l = parseFloat(limit);
    if (!cat.trim() || isNaN(l)) return;
    addBudget({
      category: cat.trim(),
      limit: l,
      month: new Date().toISOString().slice(0, 7),
    });
    setCat("");
    setLimit("");
  };
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold tracking-tight">Budgets</h1>
        <p className="text-sm faded max-w-lg">
          Smart budgeting & recommendations coming. Current pacing vs projection
          shown below.
        </p>
      </header>
      <div className="card">
        <h2 className="card-title">Add Budget</h2>
        <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto_auto]">
          <input
            className="field"
            placeholder="Category"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
          />
          <input
            className="field"
            placeholder="Limit"
            type="number"
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          <button className="ui-btn primary" onClick={submit}>
            Add
          </button>
        </div>
      </div>
      <div className="card">
        <h2 className="card-title">Current Month</h2>
        <ul className="space-y-3 text-sm">
          {budgetUsage.map((b) => (
            <li key={b.id} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-medium">{b.category}</span>
                <span className="text-xs faded">
                  ${b.used.toFixed(0)} / {b.limit.toFixed(0)} (
                  {Math.round(b.pct * 100)}%)
                </span>
              </div>
              <div className="h-2 bg-elevate-hover rounded-full overflow-hidden relative">
                <div
                  className={`h-full ${
                    b.pct > 1
                      ? "bg-danger"
                      : b.pacePct > 1
                      ? "bg-warning"
                      : "bg-accent"
                  }`}
                  style={{width: `${Math.min(1, b.pct) * 100}%`}}
                />
                <div className="absolute inset-0 flex">
                  <div
                    style={{width: `${Math.min(100, b.pacePct * 100)}%`}}
                    className="h-full bg-accent/10"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 text-[10px] faded">
                <span>Projected: {Math.round(b.pacePct * 100)}%</span>
                <button
                  className="ui-btn outline !py-1 !px-2 text-[10px]"
                  onClick={() => {
                    const newLimit = prompt("New limit", String(b.limit));
                    if (!newLimit) return;
                    const l = parseFloat(newLimit);
                    if (isNaN(l)) return;
                    updateBudgetLimit(b.id, l);
                  }}
                >
                  Adjust
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
