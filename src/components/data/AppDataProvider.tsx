"use client";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
} from "react";

// Domain models
export interface Task {
  id: string;
  title: string;
  priority: "Low" | "Med" | "High";
  done: boolean;
  due?: string;
  goalId?: string;
}
export interface Expense {
  id: string;
  category: string;
  amount: number;
  date: string;
  note?: string;
}
export interface Budget {
  id: string;
  category: string;
  limit: number;
  month: string;
}
export interface Goal {
  id: string;
  title: string;
  targetAmount?: number;
  progress: number;
}

interface State {
  tasks: Task[];
  expenses: Expense[];
  budgets: Budget[];
  goals: Goal[];
}

const initialState: State = {
  tasks: [
    {
      id: "t1",
      title: "Prepare Q3 budget review",
      priority: "High",
      done: false,
      due: new Date().toISOString().slice(0, 10),
    },
    {id: "t2", title: "Follow up with supplier", priority: "Med", done: false},
    {id: "t3", title: "Daily personal workout", priority: "Low", done: true},
  ],
  expenses: [
    {
      id: "e1",
      category: "Groceries",
      amount: 82.45,
      date: new Date(Date.now() - 86400000).toISOString().slice(0, 10),
    },
    {
      id: "e2",
      category: "Subscriptions",
      amount: 19.99,
      date: new Date().toISOString().slice(0, 10),
    },
  ],
  budgets: [
    {
      id: "b1",
      category: "Food",
      limit: 600,
      month: new Date().toISOString().slice(0, 7),
    },
    {
      id: "b2",
      category: "Transport",
      limit: 250,
      month: new Date().toISOString().slice(0, 7),
    },
  ],
  goals: [
    {
      id: "g1",
      title: "Emergency Fund 6mo",
      targetAmount: 15000,
      progress: 0.72,
    },
    {id: "g2", title: "Vacation Fund", targetAmount: 3000, progress: 0.38},
  ],
};

type Action =
  | {type: "task/add"; task: Omit<Task, "id">}
  | {type: "task/toggle"; id: string}
  | {type: "task/delete"; id: string}
  | {type: "expense/add"; expense: Omit<Expense, "id">}
  | {type: "goal/updateProgress"; id: string; progress: number}
  | {
      type: "goal/add";
      goal: Omit<Goal, "id" | "progress"> & {progress?: number};
    }
  | {type: "budget/add"; budget: Omit<Budget, "id">}
  | {type: "budget/update"; id: string; limit: number};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "task/add":
      return {
        ...state,
        tasks: [...state.tasks, {...action.task, id: crypto.randomUUID()}],
      };
    case "task/toggle": {
      const was = state.tasks.find((t) => t.id === action.id);
      const tasks = state.tasks.map((t) =>
        t.id === action.id ? {...t, done: !t.done} : t
      );
      let goals = state.goals;
      if (was?.goalId) {
        goals = goals.map((g) => {
          if (g.id !== was.goalId) return g;
          const delta = was.done ? -0.02 : 0.02; // inverse because we flip done
          const progress = Math.min(1, Math.max(0, g.progress + delta));
          return {...g, progress};
        });
      }
      return {...state, tasks, goals};
    }
    case "task/delete":
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.id),
      };
    case "expense/add":
      return {
        ...state,
        expenses: [
          ...state.expenses,
          {...action.expense, id: crypto.randomUUID()},
        ],
      };
    case "goal/updateProgress":
      return {
        ...state,
        goals: state.goals.map((g) =>
          g.id === action.id ? {...g, progress: action.progress} : g
        ),
      };
    case "goal/add":
      return {
        ...state,
        goals: [
          ...state.goals,
          {
            id: crypto.randomUUID(),
            progress: action.goal.progress ?? 0,
            title: action.goal.title,
            targetAmount: action.goal.targetAmount,
          },
        ],
      };
    case "budget/add":
      return {
        ...state,
        budgets: [
          ...state.budgets,
          {id: crypto.randomUUID(), ...action.budget},
        ],
      };
    case "budget/update":
      return {
        ...state,
        budgets: state.budgets.map((b) =>
          b.id === action.id ? {...b, limit: action.limit} : b
        ),
      };
    default:
      return state;
  }
}

interface Ctx extends State {
  addTask: (task: Omit<Task, "id">) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  addExpense: (expense: Omit<Expense, "id">) => void;
  updateGoalProgress: (id: string, progress: number) => void;
  addGoal: (goal: Omit<Goal, "id" | "progress"> & {progress?: number}) => void;
  addBudget: (budget: Omit<Budget, "id">) => void;
  updateBudgetLimit: (id: string, limit: number) => void;
  monthlySpend: number;
  budgetUsage: {
    id: string;
    category: string;
    used: number;
    limit: number;
    pct: number;
    pacePct: number;
    month: string;
  }[];
}

const AppDataContext = createContext<Ctx | undefined>(undefined);

export default function AppDataProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addTask = useCallback(
    (task: Omit<Task, "id">) => dispatch({type: "task/add", task}),
    []
  );
  const toggleTask = useCallback(
    (id: string) => dispatch({type: "task/toggle", id}),
    []
  );
  const deleteTask = useCallback(
    (id: string) => dispatch({type: "task/delete", id}),
    []
  );
  const addExpense = useCallback(
    (expense: Omit<Expense, "id">) => dispatch({type: "expense/add", expense}),
    []
  );
  const updateGoalProgress = useCallback(
    (id: string, progress: number) =>
      dispatch({type: "goal/updateProgress", id, progress}),
    []
  );
  const addGoal = useCallback(
    (goal: Omit<Goal, "id" | "progress"> & {progress?: number}) =>
      dispatch({type: "goal/add", goal}),
    []
  );
  const addBudget = useCallback(
    (budget: Omit<Budget, "id">) => dispatch({type: "budget/add", budget}),
    []
  );
  const updateBudgetLimit = useCallback(
    (id: string, limit: number) => dispatch({type: "budget/update", id, limit}),
    []
  );

  const monthKey = new Date().toISOString().slice(0, 7);
  const monthlySpend = useMemo(
    () =>
      state.expenses
        .filter((e) => e.date.startsWith(monthKey))
        .reduce((sum, e) => sum + e.amount, 0),
    [state.expenses, monthKey]
  );
  const budgetUsage = useMemo(() => {
    const daysInMonth = new Date(
      new Date().getFullYear(),
      new Date().getMonth() + 1,
      0
    ).getDate();
    const day = new Date().getDate();
    return state.budgets
      .filter((b) => b.month === monthKey)
      .map((b) => {
        const used = state.expenses
          .filter(
            (e) => e.date.startsWith(monthKey) && e.category === b.category
          )
          .reduce((s, e) => s + e.amount, 0);
        const pct = used / b.limit;
        const projected = (used / day) * daysInMonth;
        const pacePct = projected / b.limit;
        return {
          id: b.id,
          category: b.category,
          used,
          limit: b.limit,
          pct,
          pacePct,
          month: b.month,
        };
      });
  }, [state.expenses, state.budgets, monthKey]);

  const value: Ctx = {
    ...state,
    addTask,
    toggleTask,
    deleteTask,
    addExpense,
    updateGoalProgress,
    addGoal,
    addBudget,
    updateBudgetLimit,
    monthlySpend,
    budgetUsage,
  };

  return (
    <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used within AppDataProvider");
  return ctx;
}
