"use client";
import {useAppData} from "@/components/data/AppDataProvider";

export default function InsightsPage() {
  const {tasks, expenses, goals, monthlySpend, budgetUsage} = useAppData();

  const completedTasks = tasks.filter((t) => t.done).length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? completedTasks / totalTasks : 0;

  const overBudgetCategories = budgetUsage.filter((b) => b.pct > 1);
  const atRiskCategories = budgetUsage.filter(
    (b) => b.pacePct > 1 && b.pct <= 1
  );

  const recentExpenses = expenses.slice(-7);
  const avgDailySpend =
    recentExpenses.length > 0
      ? recentExpenses.reduce((sum, e) => sum + e.amount, 0) / 7
      : 0;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold tracking-tight">Insights</h1>
        <p className="text-sm faded max-w-lg">
          Analytics & forecasting. Anomaly detection and goal predictions coming
          soon.
        </p>
      </header>

      <div className="grid-dash">
        <div className="card">
          <h2 className="card-title">Task Performance</h2>
          <div className="divider" />
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Completion Rate</span>
              <span className="font-semibold">
                {Math.round(completionRate * 100)}%
              </span>
            </div>
            <div className="h-2 rounded-full bg-elevate-hover overflow-hidden">
              <div
                className="h-full bg-accent"
                style={{width: `${completionRate * 100}%`}}
              />
            </div>
            <p className="text-xs faded">
              {completedTasks} of {totalTasks} tasks completed
            </p>
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Spending Insights</h2>
          <div className="divider" />
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Monthly Spend</span>
              <span className="font-semibold">${monthlySpend.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Avg Daily (7d)</span>
              <span className="font-semibold">${avgDailySpend.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Projected Month</span>
              <span className="font-semibold">
                ${(avgDailySpend * 30).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="card area-wide">
          <h2 className="card-title">Budget Alerts</h2>
          <div className="divider" />
          <div className="space-y-4">
            {overBudgetCategories.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-danger mb-2">
                  Over Budget
                </h3>
                <ul className="space-y-1">
                  {overBudgetCategories.map((b) => (
                    <li
                      key={b.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span>{b.category}</span>
                      <span className="text-danger">
                        {Math.round(b.pct * 100)}% used
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {atRiskCategories.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-warning mb-2">
                  At Risk (Based on Pace)
                </h3>
                <ul className="space-y-1">
                  {atRiskCategories.map((b) => (
                    <li
                      key={b.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span>{b.category}</span>
                      <span className="text-warning">
                        Projected {Math.round(b.pacePct * 100)}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {overBudgetCategories.length === 0 &&
              atRiskCategories.length === 0 && (
                <p className="text-sm faded">All budgets on track! 🎉</p>
              )}
          </div>
        </div>

        <div className="card">
          <h2 className="card-title">Goal Progress</h2>
          <div className="divider" />
          <div className="space-y-3">
            {goals.map((g) => (
              <div key={g.id} className="flex items-center justify-between">
                <span className="text-sm truncate flex-1">{g.title}</span>
                <span className="text-xs faded">
                  {Math.round(g.progress * 100)}%
                </span>
              </div>
            ))}
            {goals.length === 0 && (
              <p className="text-sm faded">No goals set yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
