"use client";

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  ReactNode,
} from "react";
import { Group, PoolixState, Contribution, Expense } from "./types";
import { mockData } from "./mock-data";

// ─── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: "HYDRATE"; state: PoolixState }
  | { type: "CREATE_GROUP"; group: Group }
  | { type: "ADD_CONTRIBUTION"; groupId: string; contribution: Contribution }
  | { type: "ADD_EXPENSE"; groupId: string; expense: Expense };

function reducer(state: PoolixState, action: Action): PoolixState {
  switch (action.type) {
    case "HYDRATE":
      return action.state;

    case "CREATE_GROUP":
      return { ...state, groups: [...state.groups, action.group] };

    case "ADD_CONTRIBUTION":
      return {
        ...state,
        groups: state.groups.map((g) =>
          g.id === action.groupId
            ? { ...g, contributions: [...g.contributions, action.contribution] }
            : g
        ),
      };

    case "ADD_EXPENSE":
      return {
        ...state,
        groups: state.groups.map((g) =>
          g.id === action.groupId
            ? { ...g, expenses: [...g.expenses, action.expense] }
            : g
        ),
      };

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

const PoolixContext = createContext<{
  state: PoolixState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function PoolixProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, mockData);

  // Hydrate from localStorage on first mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("poolix-v1");
      if (saved) dispatch({ type: "HYDRATE", state: JSON.parse(saved) });
    } catch {
      // corrupted storage — ignore and use defaults
    }
  }, []);

  // Persist on every change
  useEffect(() => {
    localStorage.setItem("poolix-v1", JSON.stringify(state));
  }, [state]);

  return (
    <PoolixContext.Provider value={{ state, dispatch }}>
      {children}
    </PoolixContext.Provider>
  );
}

export function usePoolix() {
  const ctx = useContext(PoolixContext);
  if (!ctx) throw new Error("usePoolix must be inside PoolixProvider");
  return ctx;
}

// ─── Derived helpers ──────────────────────────────────────────────────────────

/** Total amount contributed to the pool. */
export function totalContributions(group: Group): number {
  return group.contributions.reduce((s, c) => s + c.amount, 0);
}

/** Expenses deducted from the pool. */
export function poolExpensesTotal(group: Group): number {
  return group.expenses
    .filter((e) => e.deductFromPool)
    .reduce((s, e) => s + e.amount, 0);
}

/** Remaining pool balance. */
export function poolBalance(group: Group): number {
  return totalContributions(group) - poolExpensesTotal(group);
}

/** How much each member has contributed. */
export function memberContributions(group: Group): Record<string, number> {
  const result: Record<string, number> = {};
  for (const m of group.members) result[m.id] = 0;
  for (const c of group.contributions) {
    result[c.memberId] = (result[c.memberId] ?? 0) + c.amount;
  }
  return result;
}

/**
 * Net balance for non-pool expenses only.
 * Positive = owed money back, Negative = owes money.
 */
export function memberNetBalances(group: Group): Record<string, number> {
  const balances: Record<string, number> = {};
  for (const m of group.members) balances[m.id] = 0;

  for (const e of group.expenses) {
    if (e.deductFromPool) continue;
    const perPerson = e.amount / e.splitAmong.length;
    // Payer is owed from each splitAmong member
    for (const mid of e.splitAmong) {
      if (mid === e.paidBy) continue;
      balances[e.paidBy] += perPerson;
      balances[mid] -= perPerson;
    }
  }

  return balances;
}

// ─── Settlement logic ─────────────────────────────────────────────────────────

export type Settlement = {
  from: string; // memberId who pays
  to: string;   // memberId who receives
  amount: number;
};

/**
 * Minimize the number of transactions needed to settle all non-pool debts.
 * Uses a greedy creditor/debtor matching algorithm.
 */
export function minimizeTransactions(group: Group): Settlement[] {
  const raw = memberNetBalances(group);

  const creditors: [string, number][] = [];
  const debtors: [string, number][] = [];

  for (const [id, bal] of Object.entries(raw)) {
    const r = Math.round(bal * 100) / 100;
    if (r > 0.5) creditors.push([id, r]);
    else if (r < -0.5) debtors.push([id, r]);
  }

  creditors.sort((a, b) => b[1] - a[1]);
  debtors.sort((a, b) => a[1] - b[1]);

  const settlements: Settlement[] = [];
  let i = 0, j = 0;

  while (i < creditors.length && j < debtors.length) {
    const [credId, credit] = creditors[i];
    const [debtId, debt] = debtors[j];
    const amount = Math.min(credit, -debt);

    if (amount >= 0.5) {
      settlements.push({ from: debtId, to: credId, amount: Math.round(amount) });
    }

    creditors[i] = [credId, credit - amount];
    debtors[j] = [debtId, debt + amount];

    if (creditors[i][1] < 0.5) i++;
    if (debtors[j][1] > -0.5) j++;
  }

  return settlements;
}

/** Derive a mock UPI ID from a display name. */
export function getUpiId(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "") + "@upi";
}

/**
 * Build a UPI deep-link URL.
 * On mobile, tapping this opens a UPI-enabled payments app.
 */
export function upiLink(toName: string, amount: number, groupName: string): string {
  const pa = getUpiId(toName);
  const pn = encodeURIComponent(toName);
  const tn = encodeURIComponent(`Poolix – ${groupName}`);
  return `upi://pay?pa=${pa}&pn=${pn}&am=${amount}&cu=INR&tn=${tn}`;
}

/** Small unique ID generator. */
export function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

/** Format a number as INR. */
export function inr(amount: number): string {
  return "₹" + Math.abs(amount).toLocaleString("en-IN");
}

/** Format ISO date string to readable short date. */
export function shortDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}
