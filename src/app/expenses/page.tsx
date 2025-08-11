"use client";
import {useAppData} from "@/components/data/AppDataProvider";
import {useState} from "react";

export default function ExpensesPage() {
  const {expenses, addExpense, monthlySpend} = useAppData();
  const [cat, setCat] = useState("");
  const [amt, setAmt] = useState("");
  const submit = () => {
    const a = parseFloat(amt);
    if (!cat.trim() || isNaN(a)) return;
    addExpense({
      category: cat.trim(),
      amount: a,
      date: new Date().toISOString().slice(0, 10),
    });
    setCat("");
    setAmt("");
  };
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold tracking-tight">Expenses</h1>
        <p className="text-sm faded max-w-lg">
          Track daily spending. Automated imports & categorization coming soon.
        </p>
      </header>
      <div className="card">
        <h2 className="card-title">Add Expense</h2>
        <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto_auto]">
          <input
            className="field"
            placeholder="Category"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
          />
          <input
            className="field"
            placeholder="Amount"
            type="number"
            value={amt}
            onChange={(e) => setAmt(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
          <button className="ui-btn primary" onClick={submit}>
            Add
          </button>
          <div className="flex items-center text-xs faded">
            Monthly: ${monthlySpend.toFixed(2)}
          </div>
        </div>
      </div>
      <div className="card">
        <h2 className="card-title">Recent</h2>
        <ul className="space-y-2 text-sm">
          {[...expenses].reverse().map((e) => (
            <li key={e.id} className="flex items-center justify-between">
              <span className="flex-1 font-medium">{e.category}</span>
              <span className="faded text-xs mr-2">{e.date}</span>
              <span className="tabular-nums font-semibold">
                ${e.amount.toFixed(2)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
