"use client";
import {Suspense, useState} from "react";
import {useAppData} from "@/components/data/AppDataProvider";

// Goals currently come from data provider initial state (progress snapshot)

function useDashboardData() {
  const {tasks, expenses, goals, monthlySpend} = useAppData();
  const tasksToday = tasks.filter((t) => !t.done).length;
  // Placeholder net worth & focus time until real integrations
  const netWorth = 128450; // would aggregate assets - liabilities
  const focusTime = 5.6; // pulled from calendar/time tracking integration
  return {
    metrics: [
      {label: "Net Worth", value: netWorth, change: 3.4},
      {label: "Monthly Spend", value: monthlySpend, change: -4.1},
      {label: "Open Tasks", value: tasksToday, change: 2},
      {label: "Focus Time (h)", value: focusTime, change: 1.1},
    ],
    expenses: expenses.slice(-6).reverse(),
    tasks,
    goals,
  };
}

export default function Home() {
  const {metrics, expenses, tasks, goals} = useDashboardData();
  const {addTask, toggleTask, deleteTask, addExpense} = useAppData();
  const [taskTitle, setTaskTitle] = useState("");
  const [taskPriority, setTaskPriority] = useState<"Low" | "Med" | "High">(
    "Med"
  );
  const [expenseCat, setExpenseCat] = useState("");
  const [expenseAmt, setExpenseAmt] = useState("");
  const submitTask = () => {
    if (!taskTitle.trim()) return;
    addTask({title: taskTitle.trim(), priority: taskPriority, done: false});
    setTaskTitle("");
  };
  const submitExpense = () => {
    const amt = parseFloat(expenseAmt);
    if (!expenseCat.trim() || isNaN(amt)) return;
    addExpense({
      category: expenseCat.trim(),
      amount: amt,
      date: new Date().toISOString().slice(0, 10),
    });
    setExpenseCat("");
    setExpenseAmt("");
  };
  return (
    <div className="space-y-10 animate-fade-in">
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Unified Productivity & Finance
        </h1>
        <p className="text-sm md:text-base max-w-2xl text-muted-foreground">
          Our solution provides automated financial management with expense
          tracking and smart budgeting. For productivity, it offers a unified
          task manager and calendar integration. The key feature is a single
          dashboard that links your tasks directly to your financial goals,
          giving you a holistic view to save time and achieve your ambitions.
        </p>
      </header>

      <section className="grid-dash">
        {metrics.map((m) => (
          <div key={m.label} className="card">
            <div className="card-header">{m.label}</div>
            <div className="card-metric">
              {m.label.includes("Spend") ? "$" : ""}
              {m.value.toLocaleString()}{" "}
              {m.label === "Focus Time (h)" && (
                <span className="text-base font-medium">h</span>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className={m.change >= 0 ? "text-success" : "text-danger"}>
                {m.change >= 0 ? "▲" : "▼"} {Math.abs(m.change)}%
              </span>
              <span className="faded">vs last period</span>
            </div>
          </div>
        ))}

        <div className="card area-wide">
          <div className="flex items-center justify-between">
            <h2 className="card-title">Recent Expenses</h2>
            <div className="flex items-center gap-2">
              <input
                placeholder="Category"
                className="field !py-1 !text-xs w-28"
                value={expenseCat}
                onChange={(e) => setExpenseCat(e.target.value)}
              />
              <input
                placeholder="Amount"
                type="number"
                className="field !py-1 !text-xs w-24"
                value={expenseAmt}
                onChange={(e) => setExpenseAmt(e.target.value)}
              />
              <button
                className="ui-btn outline text-xs"
                onClick={submitExpense}
              >
                Add
              </button>
            </div>
          </div>
          <div className="divider" />
          <ul className="space-y-2 text-sm">
            {expenses.map((e) => (
              <li key={e.id} className="flex items-center gap-3">
                <div className="flex-1 flex items-center justify-between">
                  <span className="font-medium">{e.category}</span>
                  <span className="faded text-xs">{e.date}</span>
                </div>
                <span className="tabular-nums font-semibold">
                  ${e.amount.toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card area-wide">
          <div className="flex items-center justify-between">
            <h2 className="card-title">Today&apos;s Tasks</h2>
            <div className="flex items-center gap-2">
              <input
                className="field !py-1 !text-xs w-40"
                placeholder="New task"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submitTask()}
              />
              <select
                className="field !py-1 !text-xs w-20"
                value={taskPriority}
                onChange={(e) =>
                  setTaskPriority(e.target.value as "Low" | "Med" | "High")
                }
              >
                <option>Low</option>
                <option>Med</option>
                <option>High</option>
              </select>
              <button className="ui-btn primary text-xs" onClick={submitTask}>
                Add
              </button>
            </div>
          </div>
          <div className="divider" />
          <ul className="space-y-2 text-sm">
            {tasks.map((t) => (
              <li key={t.id} className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="accent-accent"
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

        <div className="card">
          <h2 className="card-title">Budget Progress</h2>
          <div className="divider" />
          <BudgetProgress />
        </div>

        <div className="card">
          <h2 className="card-title">Goals</h2>
          <div className="divider" />
          <ul className="space-y-2 text-sm">
            {goals.map((g) => (
              <li key={g.id} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span>{g.title}</span>
                  <span className="faded text-xs">
                    {Math.round(g.progress * 100)}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-elevate-hover overflow-hidden">
                  <div
                    className="h-full bg-accent"
                    style={{width: `${g.progress * 100}%`}}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <Suspense
          fallback={<div className="faded text-sm">Loading insights...</div>}
        >
          <div className="grid md:grid-cols-2 gap-6">
            <InsightPanel
              title="Cash Flow Snapshot"
              description="Quick look at income vs expense over recent weeks."
            >
              <MiniBar
                values={[5, 7, 6, 8, 9, 7, 10]}
                labels={["W1", "W2", "W3", "W4", "W5", "W6", "W7"]}
              />
            </InsightPanel>
            <InsightPanel
              title="Task Completion"
              description="Daily completion trend across this week."
            >
              <MiniLine values={[60, 72, 55, 80, 76, 88, 92]} />
            </InsightPanel>
          </div>
        </Suspense>
      </section>
    </div>
  );
}

function InsightPanel({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold tracking-tight">{title}</h3>
      </div>
      <p className="text-xs faded -mt-1 mb-2 max-w-sm leading-relaxed">
        {description}
      </p>
      {children}
    </div>
  );
}

function BudgetProgress() {
  // Hard-coded demo categories
  const cats = [
    {name: "Housing", used: 820, total: 1200},
    {name: "Food", used: 340, total: 600},
    {name: "Transport", used: 110, total: 250},
    {name: "Leisure", used: 95, total: 200},
  ];
  return (
    <ul className="space-y-3">
      {cats.map((c) => {
        const pct = Math.min(1, c.used / c.total);
        return (
          <li key={c.name} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">{c.name}</span>
              <span className="tabular-nums">
                ${c.used.toFixed(0)} / {c.total}
              </span>
            </div>
            <div className="h-2 rounded-full bg-elevate-hover overflow-hidden relative">
              <div
                className={
                  "h-full " +
                  (pct > 0.85
                    ? "bg-danger"
                    : pct > 0.65
                    ? "bg-warning"
                    : "bg-accent")
                }
                style={{width: `${pct * 100}%`}}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function MiniBar({values, labels}: {values: number[]; labels: string[]}) {
  const max = Math.max(...values);
  return (
    <div className="flex items-end gap-2 h-32 w-full">
      {values.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div className="w-full rounded-sm bg-accent/25 overflow-hidden">
            <div
              className="bg-accent h-full"
              style={{height: `${(v / max) * 100}%`}}
            />
          </div>
          <span className="text-[10px] faded">{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

function MiniLine({values}: {values: number[]}) {
  // Render as simple SVG sparkline
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 100;
      const y = ((v - min) / (max - min || 1)) * 100;
      return `${x},${100 - y}`;
    })
    .join(" ");
  return (
    <div className="w-full h-32">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <polyline
          fill="none"
          stroke="var(--accent)"
          strokeWidth={2}
          points={points}
          vectorEffect="non-scaling-stroke"
        />
        {values.map((v, i) => {
          const x = (i / (values.length - 1)) * 100;
          const y = ((v - min) / (max - min || 1)) * 100;
          return (
            <circle key={i} cx={x} cy={100 - y} r={1.8} fill="var(--accent)" />
          );
        })}
      </svg>
    </div>
  );
}
